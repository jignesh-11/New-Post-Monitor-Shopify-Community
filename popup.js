// Popup UI Logic

document.addEventListener('DOMContentLoaded', async () => {
    // Load current settings
    await loadSettings();

    // Set up event listeners
    setupEventListeners();
});

// Load settings from storage
async function loadSettings() {
    const settings = await chrome.storage.local.get([
        'monitoringEnabled',
        'targetUrl',
        'lastPostTitle',
        'lastPostLink'
    ]);

    // Update UI
    document.getElementById('monitoringToggle').checked = settings.monitoringEnabled || false;
    document.getElementById('targetUrl').value = settings.targetUrl || 'https://community.shopify.com/';

    updateStatus(settings.monitoringEnabled);
    updateLastPost(settings.lastPostTitle, settings.lastPostLink);
}

// Set up event listeners
function setupEventListeners() {
    // Monitoring toggle
    document.getElementById('monitoringToggle').addEventListener('change', async (e) => {
        const enabled = e.target.checked;
        await chrome.storage.local.set({ monitoringEnabled: enabled });
        updateStatus(enabled);

        if (enabled) {
            showMessage('Monitoring started!');
        } else {
            showMessage('Monitoring stopped!');
        }
    });

    // Save URL button
    document.getElementById('saveUrl').addEventListener('click', async () => {
        const url = document.getElementById('targetUrl').value.trim();

        if (!url) {
            showMessage('Please enter a valid URL', true);
            return;
        }

        // Validate URL
        try {
            new URL(url);
        } catch (error) {
            showMessage('Invalid URL format', true);
            return;
        }

        await chrome.storage.local.set({ targetUrl: url });
        showMessage('URL saved successfully!');
    });

    // Check Now button
    document.getElementById('checkNow').addEventListener('click', async () => {
        showMessage('Checking for new posts...');

        // Send message to background script to check immediately
        chrome.runtime.sendMessage({ action: 'checkNow' }, (response) => {
            if (chrome.runtime.lastError) {
                showMessage('Error: ' + chrome.runtime.lastError.message, true);
            } else {
                showMessage('Check completed!');
                // Reload settings to show updated last post
                setTimeout(loadSettings, 1000);
            }
        });
    });

    // Listen for storage changes
    chrome.storage.onChanged.addListener((changes, namespace) => {
        if (namespace === 'local') {
            if (changes.monitoringEnabled) {
                updateStatus(changes.monitoringEnabled.newValue);
            }
            if (changes.lastPostTitle || changes.lastPostLink) {
                const title = changes.lastPostTitle?.newValue;
                const link = changes.lastPostLink?.newValue;
                updateLastPost(title, link);
            }
        }
    });
}

// Update status display
function updateStatus(enabled) {
    const statusEl = document.getElementById('status');

    if (enabled) {
        statusEl.textContent = 'Status: Active - Checking every 60 seconds';
        statusEl.className = 'status active';
    } else {
        statusEl.textContent = 'Status: Inactive';
        statusEl.className = 'status inactive';
    }
}

// Update last post display
function updateLastPost(title, link) {
    const lastPostEl = document.getElementById('lastPost');
    const lastPostContentEl = document.getElementById('lastPostContent');

    if (title && link) {
        lastPostContentEl.innerHTML = `<a href="${link}" target="_blank" style="color: white; text-decoration: underline;">${title}</a>`;
        lastPostEl.style.display = 'block';
    } else {
        lastPostEl.style.display = 'none';
    }
}

// Show temporary message
function showMessage(message, isError = false) {
    const statusEl = document.getElementById('status');
    const originalText = statusEl.textContent;
    const originalClass = statusEl.className;

    statusEl.textContent = message;
    statusEl.className = isError ? 'status inactive' : 'status active';

    setTimeout(() => {
        statusEl.textContent = originalText;
        statusEl.className = originalClass;
    }, 3000);
}
