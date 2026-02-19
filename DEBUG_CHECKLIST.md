# Debugging Checklist

## Step 1: Check Service Worker Status
- [ ] Service worker is running
- [ ] No errors in service worker console
- [ ] Extension installed successfully

## Step 2: Check Monitoring Status
- [ ] Monitoring toggle is ON
- [ ] URL is saved correctly
- [ ] "Check Now" button works

## Step 3: Check Permissions
- [ ] Notifications permission granted
- [ ] Host permissions granted
- [ ] Alarms permission granted

## Step 4: Check Console Logs
- [ ] "Extension installed" message appears
- [ ] "Starting monitoring..." appears when enabled
- [ ] "Checking for new posts at: ..." appears
- [ ] "Found post:" or "No posts found" appears

## Step 5: Test Manual Check
- [ ] Click "Check Now" button
- [ ] Check service worker console for output
- [ ] Verify fetch request completes

## Current Issues to Investigate
- Extension not detecting new posts
- No notifications appearing
- Need to verify regex patterns match actual HTML structure
