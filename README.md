# New Post Monitor - Chrome Extension

A Chrome Extension (Manifest V3) that monitors webpages for new posts and sends desktop notifications.

## Features

- ✅ **Manifest V3** compliant
- ✅ **Service Worker** background script
- ✅ **Chrome Alarms API** for periodic checks (every 60 seconds)
- ✅ **Fetch & DOMParser** for HTML parsing
- ✅ **Chrome Storage** for state management
- ✅ **Desktop Notifications** with click-to-open functionality
- ✅ **Modern UI** with enable/disable toggle
- ✅ **Configurable URL** monitoring
- ✅ **Error handling** for failed requests

## Installation

1. Open Chrome and navigate to `chrome://extensions/`
2. Enable **Developer mode** (toggle in top-right corner)
3. Click **Load unpacked**
4. Select the `chrome-extension` folder

## Usage

1. Click the extension icon in your Chrome toolbar
2. Enter the URL you want to monitor (default: https://community.shopify.com/)
3. Click **Save URL**
4. Toggle **Monitoring** to ON
5. The extension will check for new posts every 60 seconds
6. When a new post is detected, you'll receive a desktop notification
7. Click the notification to open the post in a new tab

## Files Structure

```
chrome-extension/
├── manifest.json       # Extension configuration
├── background.js       # Service worker (background logic)
├── popup.html         # Extension popup UI
├── popup.js           # Popup UI logic
├── icons/             # Extension icons
│   ├── icon16.png
│   ├── icon48.png
│   └── icon128.png
└── README.md          # This file
```

## How It Works

1. **Service Worker**: Runs in the background and manages the monitoring logic
2. **Chrome Alarms**: Triggers checks every 60 seconds instead of setInterval
3. **Fetch API**: Retrieves the webpage HTML
4. **DOMParser**: Parses HTML to extract post information
5. **Chrome Storage**: Stores the last detected post to compare with new checks
6. **Chrome Notifications**: Shows desktop notifications for new posts
7. **Notification Click Handler**: Opens the post link when notification is clicked

## Permissions

- `notifications` - For desktop notifications
- `storage` - For storing last post data
- `alarms` - For periodic checks
- `https://community.shopify.com/*` - Default monitored site
- `https://*/*` - Allow monitoring any HTTPS site

## Customization

### Change Check Interval

Edit `background.js` and modify the `CHECK_INTERVAL` constant:

```javascript
const CHECK_INTERVAL = 1; // minutes (default: 1 = 60 seconds)
```

### Adjust Post Selectors

The extension tries multiple CSS selectors to find posts. If monitoring a different site, you may need to adjust the selectors in `background.js`:

```javascript
function extractLatestPost(doc) {
  const selectors = [
    '.topic-list-item:first-child .topic-title a',
    // Add your custom selectors here
  ];
  // ...
}
```

## Troubleshooting

### No notifications appearing
- Check if Chrome notifications are enabled in your system settings
- Verify monitoring is toggled ON in the extension popup
- Check the browser console for errors (chrome://extensions/ → Details → Inspect views: service worker)

### Wrong posts detected
- The extension uses CSS selectors to find posts
- Different websites have different HTML structures
- You may need to customize the selectors in `extractLatestPost()` function

### Extension not loading
- Ensure all files are in the correct location
- Check for syntax errors in the browser console
- Verify manifest.json is valid JSON

## Development

To modify the extension:

1. Make your changes to the source files
2. Go to `chrome://extensions/`
3. Click the **Reload** button for this extension
4. Test your changes

## License

MIT License - Feel free to use and modify as needed.
