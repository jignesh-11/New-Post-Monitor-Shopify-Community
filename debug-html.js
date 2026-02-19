// Run this in the service worker console to debug

fetch('https://community.shopify.com/latest')
    .then(r => r.text())
    .then(html => {
        console.log('=== DEBUGGING HTML STRUCTURE ===');
        console.log('Total HTML length:', html.length);

        // Check for various patterns
        console.log('\n1. Checking for class="title":');
        console.log('  Found:', html.includes('class="title'));

        console.log('\n2. Checking for class=\'title\':');
        console.log('  Found:', html.includes("class='title"));

        console.log('\n3. Checking for raw-link:');
        console.log('  Found:', html.includes('raw-link'));

        console.log('\n4. Checking for /t/ links:');
        const tCount = (html.match(/\/t\//g) || []).length;
        console.log('  Count:', tCount);

        console.log('\n5. First 5 occurrences of href with /t/:');
        const hrefPattern = /href=['"]([^'"]*\/t\/[^'"]*)['"]/g;
        let match;
        let count = 0;
        while ((match = hrefPattern.exec(html)) !== null && count < 5) {
            console.log(`  ${count + 1}. ${match[1]}`);
            count++;
        }

        console.log('\n6. Looking for actual link tags:');
        const linkPattern = /<a[^>]{0,200}href=['"]https:\/\/community\.shopify\.com\/t\/[^'"]+['"][^>]{0,200}>/gi;
        const links = html.match(linkPattern);
        if (links) {
            console.log(`  Found ${links.length} links`);
            console.log('  First link:', links[0]);
        } else {
            console.log('  No links found');
        }

        console.log('\n7. Sample of HTML around first /t/:');
        const tIndex = html.indexOf('/t/');
        if (tIndex > -1) {
            console.log(html.substring(tIndex - 100, tIndex + 200));
        }

        console.log('\n=== END DEBUG ===');
    });
