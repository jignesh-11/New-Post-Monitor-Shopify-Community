# 🔔 Notification Troubleshooting Guide

## Quick Check

**After reloading the extension, check the service worker console for:**
```
🔔 Showing notification...
📢 Creating notification...
✅ Notification created with ID: ...
```

If you see these logs but NO notification appears on your screen, follow the steps below.

---

## Step 1: Check Chrome Notification Permission

1. Go to `chrome://settings/content/notifications`
2. Make sure **"Sites can ask to send notifications"** is enabled
3. Check if Chrome is in the **"Allowed to send notifications"** list
4. If not, add it manually

---

## Step 2: Check System Notification Settings

### Linux (Ubuntu/Debian):
1. Open **Settings** → **Notifications**
2. Make sure notifications are enabled
3. Check if **Google Chrome** is in the list and enabled
4. If Chrome is blocked, enable it

### Alternative (Linux):
```bash
# Check if notifications work at all
notify-send "Test" "This is a test notification"
```

If the test notification doesn't appear, your system notifications might be disabled.

---

## Step 3: Test Notification Manually

1. Open service worker console (`chrome://extensions/` → Inspect views)
2. Paste this code:
```javascript
chrome.notifications.create({
    type: 'basic',
    iconUrl: 'icons/icon128.png',
    title: 'Test Notification',
    message: 'This is a test!',
    priority: 2
}, (id) => {
    if (chrome.runtime.lastError) {
        console.error('Error:', chrome.runtime.lastError);
    } else {
        console.log('Notification created:', id);
    }
});
```

3. Press Enter
4. **You should see a notification appear on your screen**

---

## Step 4: Check for Errors

In the service worker console, look for:
- `❌ Notification error: ...` - This means there's a permission issue
- No error but no notification - System notifications might be disabled

---

## Step 5: Enable Chrome Notifications in System

### If notifications still don't work:

**Linux:**
```bash
# Install notification daemon if missing
sudo apt-get install notification-daemon

# Restart notification service
killall notification-daemon
```

**Check Chrome flags:**
1. Go to `chrome://flags/`
2. Search for "notifications"
3. Make sure **"Enable system notifications"** is set to **Default** or **Enabled**

---

## Common Issues

### Issue 1: "Notifications blocked by system"
**Fix:** Enable Chrome in system notification settings

### Issue 2: "No notification appears but no error"
**Fix:** Check if Do Not Disturb mode is enabled on your system

### Issue 3: "Notification permission denied"
**Fix:** 
1. Go to `chrome://settings/content/notifications`
2. Remove Chrome from "Not allowed" list
3. Reload extension

---

## What Should Happen

When a new post (≤1 minute old) is detected:
1. Console shows: `🆕 New post detected!`
2. Console shows: `🔔 Showing notification...`
3. Console shows: `📢 Creating notification...`
4. Console shows: `✅ Notification created with ID: ...`
5. **A notification appears on your screen** with:
   - Title: "New Post Detected!"
   - Message: The post title
   - Icon: Extension icon

---

## Still Not Working?

Share the **exact console output** when a new post is detected, including any errors.
