# CRITICAL FIX REQUIRED

## Error: chrome.alarms API not available

The error "Cannot read properties of undefined (reading 'addListener')" means Chrome is not loading the `alarms` API properly.

## Solution Steps:

### Step 1: Completely Remove the Extension
1. Go to `chrome://extensions/`
2. Find "New Post Monitor"
3. Click **REMOVE** (not just disable)
4. Confirm removal

### Step 2: Restart Chrome
1. **Close Chrome completely** (all windows)
2. **Reopen Chrome**

### Step 3: Reload the Extension
1. Go to `chrome://extensions/`
2. Enable **Developer mode** (top-right toggle)
3. Click **Load unpacked**
4. Select: `/var/www/html/test-app/fun-thing/chrome-extension`
5. Click **Select Folder**

### Step 4: Verify Permissions
After loading, check that the extension shows these permissions:
- ✅ Display notifications
- ✅ Read and change your data on all sites
- ✅ Use the alarms API

### Step 5: Test
1. Click the extension icon
2. Open the popup
3. Right-click → **Inspect** to open DevTools
4. Check for any errors in the Console

### Step 6: Check Service Worker
1. In `chrome://extensions/`, find "New Post Monitor"
2. Click **"Inspect views: service worker"**
3. Look for the message: "Extension installed"
4. Should NOT see any errors about `chrome.alarms`

---

## If Still Not Working

The issue might be that you're testing on a browser that doesn't support all Manifest V3 features. Make sure you're using:

- **Chrome version 88+** (check: `chrome://version/`)
- **NOT** Chromium-based browsers with limited extension support

---

## Alternative: Fallback to setInterval

If chrome.alarms continues to fail, I can modify the extension to use `setInterval` as a fallback (though this is less efficient in service workers).
