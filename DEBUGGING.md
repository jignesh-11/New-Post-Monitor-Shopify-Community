# 🔍 DEBUGGING GUIDE - Extension Not Working

## Quick Diagnosis Steps

### Step 1: Open Service Worker Console
1. Go to `chrome://extensions/`
2. Find "New Post Monitor"
3. Click **"Inspect views: service worker"**
4. A DevTools window will open

### Step 2: Run Test Script
1. In the service worker console, copy and paste the contents of `test-script.js`
2. Press Enter
3. Wait 3 seconds for results
4. **Share the output with me** - this will tell us exactly what's wrong

### Step 3: Check What You Should See

#### ✅ If Working Correctly:
```
=== TESTING EXTENSION ===
1. Chrome APIs available:
  - chrome.storage: true
  - chrome.alarms: true
  - chrome.notifications: true
2. Current storage: {monitoringEnabled: true, targetUrl: "...", ...}
3. Testing fetch...
  - Fetch status: 200
  - HTML length: 50000+ (some large number)
4. Testing regex patterns...
  ✓ Pattern 1 matched!
    Title: Some Post Title
    Link: /t/some-link
5. Triggering manual check...
Checking for new posts at: https://community.shopify.com/
Found post: {title: "...", link: "..."}
```

#### ❌ If NOT Working:
You might see:
- `chrome.alarms: false` - Alarms API not available
- `Fetch error` - Network issue or CORS
- `No patterns matched!` - HTML structure doesn't match our regex
- `No posts found on page` - Regex not finding posts

---

## Common Issues & Fixes

### Issue 1: Monitoring Not Enabled
**Symptom**: Nothing happens, no logs

**Fix**:
1. Click extension icon
2. Toggle "Monitoring" to ON
3. Click "Save URL"
4. Click "Check Now"

### Issue 2: chrome.alarms Not Available
**Symptom**: Error about `chrome.alarms`

**Fix**:
1. Remove extension completely
2. Restart Chrome
3. Reload extension

### Issue 3: Regex Not Matching
**Symptom**: Console shows "No posts found on page"

**Fix**: The HTML structure might have changed. Run the test script and share the output.

### Issue 4: Notifications Blocked
**Symptom**: Posts detected but no notifications

**Fix**:
1. Check Chrome notification settings
2. Go to `chrome://settings/content/notifications`
3. Make sure notifications are allowed
4. Check if extension has notification permission

### Issue 5: CORS or Fetch Errors
**Symptom**: Fetch fails with CORS error

**Fix**: This shouldn't happen with proper host_permissions, but if it does:
1. Check manifest.json has correct host_permissions
2. Reload extension

---

## Manual Test Procedure

### Test 1: Check Extension Popup
1. Click extension icon
2. Popup should open (purple gradient design)
3. You should see:
   - Monitoring toggle
   - URL input field
   - "Save URL" button
   - "Check Now" button
   - Status display

### Test 2: Enable Monitoring
1. Enter URL: `https://community.shopify.com/`
2. Click "Save URL"
3. Toggle "Monitoring" to ON
4. Status should change to "Active - Checking every 60 seconds"

### Test 3: Manual Check
1. Click "Check Now" button
2. Status should briefly show "Checking for new posts..."
3. Open service worker console
4. You should see logs about checking

### Test 4: Wait for Notification
1. Keep monitoring enabled
2. Wait 60 seconds
3. Check service worker console for "Checking for new posts..."
4. If a new post is found, you should get a notification

---

## What to Share with Me

Please run the test script and share:

1. **All console output** from the test script
2. **Any errors** (red text) in the console
3. **Screenshot** of the extension popup
4. **Chrome version**: Go to `chrome://version/` and share the version number

This will help me fix the exact issue you're experiencing!
