const { test, expect } = require('@playwright/test');
const path = require('node:path');
for (const task of ['Chat', 'Segments']) {
  test(task + ' renders validated results from the built artifact', async ({ page }) => {
    await page.route('https://www.youtube.com/**', route => route.fulfill({ contentType: 'text/html', body: '<html><body></body></html>' }));
    await page.goto('https://www.youtube.com/watch?v=fixture');
    await page.evaluate(() => {
      window.GM_getValue = (k, d) => d;
      window.GM_setValue = () => {};
      window.GM_registerMenuCommand = () => {};
      window.GM_xmlhttpRequest = o => {
        const response = { claims: [{ text: 'The speaker identifies a sponsor.', evidence: ['cue-0'] }], segments: [{ category: 'sponsor', start: 1, end: 4, evidence: ['cue-0'] }] };
        const timer = setTimeout(() => o.onload({ status: 200, responseText: JSON.stringify({ choices: [{ message: { content: JSON.stringify(response) } }] }) }), 1);
        return { abort() { clearTimeout(timer); o.onabort(); } };
      };
    });
    await page.addScriptTag({ path: path.resolve(__dirname, '../../youtube-ai-companion.user.js') });
    await page.getByRole('button', { name: 'Video companion', exact: true }).click();
    await page.getByLabel('Caption text').fill('WEBVTT\n\n00:01.000 --> 00:04.000\nThis section is paid for by our sponsor.');
    await page.getByRole('button', { name: 'Import captions' }).click();
    await page.getByRole('checkbox').check();
    await page.getByRole('button', { name: task, exact: true }).click();
    if (task === 'Chat') {
      await page.getByLabel('Question about this video').fill('Who paid for this section?');
      await page.getByRole('button', { name: 'Ask', exact: true }).click();
    }
    await expect(page.locator('output')).toContainText('Completed with g4f');
    const claim = page.getByRole('article').filter({ hasText: 'The speaker identifies a sponsor.' });
    await expect(claim).toBeVisible();
    await expect(claim.getByRole('button', { name: '0:01', exact: true })).toBeVisible();
    const segment = page.getByRole('article').filter({ hasText: 'AI suggestion: sponsor' });
    await expect(segment).toBeVisible();
    await expect(segment.getByRole('button', { name: '0:01–0:04', exact: true })).toBeVisible();
  });
}
