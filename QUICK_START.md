# 🚀 QUICK START - Debug Your Extension

## Step 1: Reload the Extension
1. Go to `chrome://extensions/`
2. Find "New Post Monitor"
3. Click the **Reload** button (circular arrow icon)

## Step 2: Open Service Worker Console
1. Click **"Inspect views: service worker"**
2. A DevTools window opens - this is your debug console

## Step 3: Enable Monitoring
1. Click the extension icon (purple bell)
2. Make sure URL is: `https://community.shopify.com/`
3. Click **"Save URL"**
4. Toggle **"Monitoring"** to ON
5. Click **"Check Now"**

## Step 4: Watch the Console
You should see detailed logs with emojis like:
```
🔍 checkForNewPost() called
📊 Storage values: {targetUrl: "...", monitoringEnabled: true}
🌐 Fetching: https://community.shopify.com/
📡 Fetch response status: 200
📄 Received HTML (50000+ characters)
🔎 Extracting latest post from HTML...
  Testing pattern 1...
  ✓ Pattern 1 matched!
  📌 Final post: { title: "...", link: "..." }
✅ Post found: {...}
🔄 Handling post: {...}
📦 Last stored post: {lastPostTitle: null, ...}
ℹ️ First run - storing initial post without notification
```

## What Each Emoji Means:
- 🔍 = Function called
- 📊 = Storage data
- 🌐 = Network request
- 📡 = Response received
- 📄 = HTML downloaded
- 🔎 = Parsing HTML
- ✓ = Pattern matched
- ✅ = Success
- ❌ = No match/failure
- 🔄 = Processing
- 📦 = Stored data
- 🆕 = New post detected!
- 🔔 = Notification sent
- ℹ️ = Info message
- 💥 = Error

## Common Scenarios:

### ✅ Working Correctly
```
🔍 checkForNewPost() called
...
✅ Post found: {title: "Some Title", link: "..."}
🔄 Handling post: ...
ℹ️ First run - storing initial post without notification
```
**Next check will trigger notification if post changes**

### ❌ No Posts Found
```
🔍 checkForNewPost() called
...
🔎 Extracting latest post from HTML...
  Testing pattern 1...
  ✗ Pattern 1 did not match
  ...
  ❌ No patterns matched the HTML
❌ No posts found on page
🔍 First 500 chars of HTML: ...
```
**Share the HTML snippet with me to fix regex patterns**

### ⏸️ Monitoring Disabled
```
🔍 checkForNewPost() called
📊 Storage values: {targetUrl: "...", monitoringEnabled: false}
⏸️ Monitoring is disabled - skipping check
```
**Turn monitoring ON in the popup**

## Need Help?
Copy ALL the console output and share it with me!
