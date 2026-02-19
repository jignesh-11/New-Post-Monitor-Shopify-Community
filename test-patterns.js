// Paste this in the service worker console to test regex patterns on actual HTML

fetch('https://community.shopify.com/latest')
    .then(r => r.text())
    .then(html => {
        console.log('=== TESTING NEW PATTERNS ===');
        console.log('HTML length:', html.length);

        // Test Pattern 1: data-topic-id in tr
        console.log('\n1. Testing data-topic-id pattern...');
        const p1 = /<tr[^>]*data-topic-id="[^"]*"[^>]*>[\s\S]*?<a[^>]*href="([^"]*)"[^>]*class="[^"]*title[^"]*"[^>]*>([^<]+)<\/a>/i;
        const m1 = html.match(p1);
        if (m1) {
            console.log('✓ MATCHED!');
            console.log('  Link:', m1[1]);
            console.log('  Title:', m1[2]);
        } else {
            console.log('✗ No match');
        }

        // Test Pattern 2: topic-title span
        console.log('\n2. Testing topic-title span pattern...');
        const p2 = /<span[^>]*class="[^"]*topic-title[^"]*"[^>]*>[\s\S]*?<a[^>]*href="([^"]*)"[^>]*>([^<]+)<\/a>/i;
        const m2 = html.match(p2);
        if (m2) {
            console.log('✓ MATCHED!');
            console.log('  Link:', m2[1]);
            console.log('  Title:', m2[2]);
        } else {
            console.log('✗ No match');
        }

        // Test Pattern 3: title class
        console.log('\n3. Testing title class pattern...');
        const p3 = /<a[^>]*class="[^"]*title[^"]*"[^>]*href="([^"]*)"[^>]*>([^<]+)<\/a>/i;
        const m3 = html.match(p3);
        if (m3) {
            console.log('✓ MATCHED!');
            console.log('  Link:', m3[1]);
            console.log('  Title:', m3[2]);
        } else {
            console.log('✗ No match');
        }

        // Show sample of actual HTML structure
        console.log('\n4. Sample HTML around first /t/ link:');
        const topicIndex = html.indexOf('/t/');
        if (topicIndex > -1) {
            const start = Math.max(0, topicIndex - 200);
            const sample = html.substring(start, topicIndex + 300);
            console.log(sample);
        }

        console.log('\n=== TEST COMPLETE ===');
    });
