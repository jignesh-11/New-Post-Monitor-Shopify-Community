// Test script to run in service worker console
// Go to chrome://extensions/ -> Inspect views: service worker
// Paste this script to test the extension

console.log('=== TESTING EXTENSION ===');

// Test 1: Check if chrome APIs are available
console.log('1. Chrome APIs available:');
console.log('  - chrome.storage:', !!chrome.storage);
console.log('  - chrome.alarms:', !!chrome.alarms);
console.log('  - chrome.notifications:', !!chrome.notifications);

// Test 2: Check current storage
chrome.storage.local.get(null, (data) => {
    console.log('2. Current storage:', data);
});

// Test 3: Test fetch to Shopify Community
console.log('3. Testing fetch...');
fetch('https://community.shopify.com/')
    .then(response => {
        console.log('  - Fetch status:', response.status);
        return response.text();
    })
    .then(html => {
        console.log('  - HTML length:', html.length);

        // Test regex patterns
        console.log('4. Testing regex patterns...');
        const patterns = [
            /<a[^>]*class="[^"]*topic-title[^"]*"[^>]*href="([^"]+)"[^>]*>([^<]+)<\/a>/i,
            /<a[^>]*class="[^"]*main-link[^"]*"[^>]*href="([^"]+)"[^>]*>([^<]+)<\/a>/i,
            /<a[^>]*href="(\/t\/[^"]+)"[^>]*>([^<]+)<\/a>/i,
        ];

        let found = false;
        patterns.forEach((pattern, index) => {
            const match = html.match(pattern);
            if (match && !found) {
                console.log(`  ✓ Pattern ${index + 1} matched!`);
                console.log('    Title:', match[2]);
                console.log('    Link:', match[1]);
                found = true;
            }
        });

        if (!found) {
            console.log('  ✗ No patterns matched!');
            console.log('  First 1000 chars of HTML:', html.substring(0, 1000));
        }
    })
    .catch(error => {
        console.error('  ✗ Fetch error:', error);
    });

// Test 4: Manually trigger check
console.log('5. Triggering manual check...');
setTimeout(() => {
    if (typeof checkForNewPost === 'function') {
        checkForNewPost();
    } else {
        console.error('  ✗ checkForNewPost function not found');
    }
}, 2000);

console.log('=== TEST COMPLETE - Check results above ===');
