// Background Service Worker for New Post Monitor

const ALARM_NAME = 'checkForNewPosts';
const CHECK_INTERVAL = 1; // minutes

// Initialize extension
chrome.runtime.onInstalled.addListener(async (details) => {
    // Only set defaults if they don't exist (don't reset on reload)
    const existing = await chrome.storage.local.get([
        'monitoringEnabled',
        'targetUrl',
        'lastPostTitle',
        'lastPostLink'
    ]);

    const defaults = {
        monitoringEnabled: existing.monitoringEnabled ?? false,
        targetUrl: existing.targetUrl ?? 'https://community.shopify.com/latest',
        lastPostTitle: existing.lastPostTitle ?? null,
        lastPostLink: existing.lastPostLink ?? null
    };

    await chrome.storage.local.set(defaults);
});

// Listen for storage changes to start/stop monitoring
chrome.storage.onChanged.addListener((changes, namespace) => {
    if (namespace === 'local' && changes.monitoringEnabled) {
        if (changes.monitoringEnabled.newValue) {
            startMonitoring();
        } else {
            stopMonitoring();
        }
    }
});

// Start monitoring
async function startMonitoring() {
    if (chrome.alarms) {
        await chrome.alarms.create(ALARM_NAME, {
            periodInMinutes: CHECK_INTERVAL
        });
    }
    checkForNewPost();
}

// Stop monitoring
async function stopMonitoring() {
    if (chrome.alarms) {
        await chrome.alarms.clear(ALARM_NAME);
    }
}

// Listen for alarm
if (chrome.alarms && chrome.alarms.onAlarm) {
    chrome.alarms.onAlarm.addListener((alarm) => {
        if (alarm.name === ALARM_NAME) {
            checkForNewPost();
        }
    });
}

// Main function to check for new posts
async function checkForNewPost() {
    try {
        const { targetUrl, monitoringEnabled } = await chrome.storage.local.get([
            'targetUrl',
            'monitoringEnabled'
        ]);

        if (!monitoringEnabled) {
            return;
        }

        // Try JSON API first (faster and more reliable)
        try {
            const jsonResponse = await fetch(`${targetUrl}.json`);
            if (jsonResponse.ok) {
                const data = await jsonResponse.json();
                const latestPost = extractLatestPostFromJSON(data);
                if (latestPost) {
                    await handleNewPost(latestPost);
                    return;
                }
            }
        } catch (jsonError) {
            // Fallback to HTML
        }

        // Fallback to HTML scraping
        const response = await fetch(targetUrl, {
            method: 'GET',
            headers: {
                'Accept': 'text/html'
            }
        });

        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }

        const html = await response.text();
        const latestPost = extractLatestPostFromHTML(html);

        if (latestPost) {
            await handleNewPost(latestPost);
        }

    } catch (error) {
        chrome.notifications.create({
            type: 'basic',
            iconUrl: 'icons/icon128.png',
            title: 'Post Monitor Error',
            message: `Failed to check for new posts: ${error.message}`
        });
    }
}

// Extract latest post from JSON API
function extractLatestPostFromJSON(data) {
    const MAX_POST_AGE_MS = 60 * 1000; // 1 minute
    const currentTime = Date.now();

    if (!data.topic_list || !data.topic_list.topics || data.topic_list.topics.length === 0) {
        return null;
    }

    // Find the first NON-PINNED topic that's recent
    for (let i = 0; i < data.topic_list.topics.length; i++) {
        const topic = data.topic_list.topics[i];

        // Skip pinned posts
        if (topic.pinned || topic.pinned_globally) {
            continue;
        }

        // Check post age
        const postTimeStr = topic.bumped_at || topic.created_at;
        const postTime = new Date(postTimeStr).getTime();
        const ageMs = currentTime - postTime;

        if (ageMs > MAX_POST_AGE_MS) {
            continue;
        }

        // Found a recent post
        const link = `https://community.shopify.com/t/${topic.slug}/${topic.id}`;
        return {
            title: topic.title,
            link: link
        };
    }

    return null;
}

// Extract latest post from HTML (fallback)
function extractLatestPostFromHTML(html) {
    const MAX_POST_AGE_MS = 60 * 1000; // 1 minute
    const currentTime = Date.now();

    // Look for ALL post-activity links with data-time
    const activityPattern = /<a href="(\/t\/[^"]+)"[^>]*class="post-activity"[^>]*>[\s\S]{0,300}?data-time="(\d+)"/gi;
    let match;
    let mostRecentPost = null;
    let mostRecentTime = 0;

    while ((match = activityPattern.exec(html)) !== null) {
        const link = `https://community.shopify.com${match[1]}`;
        const postTime = parseInt(match[2]);
        const ageMs = currentTime - postTime;

        // Only consider posts within 1 minute
        if (ageMs <= MAX_POST_AGE_MS && postTime > mostRecentTime) {
            mostRecentTime = postTime;

            // Extract title from the link
            const titleMatch = link.match(/\/t\/([^\/]+)/);
            const title = titleMatch ? titleMatch[1].replace(/-/g, ' ') : 'New Post';

            mostRecentPost = { title, link, ageMs };
        }
    }

    if (mostRecentPost) {
        return { title: mostRecentPost.title, link: mostRecentPost.link };
    }

    return null;
}

// Handle new post detection
async function handleNewPost(post) {
    const { lastPostTitle, lastPostLink } = await chrome.storage.local.get([
        'lastPostTitle',
        'lastPostLink'
    ]);

    if (post.title !== lastPostTitle || post.link !== lastPostLink) {
        // Update storage
        await chrome.storage.local.set({
            lastPostTitle: post.title,
            lastPostLink: post.link
        });

        // Show notification
        showNotification(post);
    }
}

// Show desktop notification
function showNotification(post) {
    chrome.notifications.create({
        type: 'basic',
        iconUrl: 'icons/icon128.png',
        title: 'New Post Detected!',
        message: post.title,
        priority: 2,
        requireInteraction: false
    }, (notificationId) => {
        if (!chrome.runtime.lastError) {
            chrome.storage.local.set({
                [`notification_${notificationId}`]: post.link
            });
        }
    });
}

// Handle notification clicks
chrome.notifications.onClicked.addListener(async (notificationId) => {
    const result = await chrome.storage.local.get([`notification_${notificationId}`]);
    const link = result[`notification_${notificationId}`];

    if (link) {
        chrome.tabs.create({ url: link });
        chrome.notifications.clear(notificationId);
        chrome.storage.local.remove([`notification_${notificationId}`]);
    }
});

// Handle messages from popup
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
    if (request.action === 'checkNow') {
        checkForNewPost()
            .then(() => sendResponse({ success: true }))
            .catch((error) => sendResponse({ success: false, error: error.message }));
        return true;
    }
});
