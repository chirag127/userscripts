const { test, expect } = require('@playwright/test');
const path = require('node:path');
test('built artifact imports captions, requires consent, renders grounded response and resets on navigation', async ({ page }) => {
  await page.route('https://www.youtube.com/**', route => route.fulfill({ contentType: 'text/html', body: '<html><body><video></video></body></html>' }));
  await page.goto('https://www.youtube.com/watch?v=fixture');
  await page.evaluate(() => {
    const store = {};
    window.GM_getValue = (key, fallback) => store[key] ?? fallback;
    window.GM_setValue = (key, value) => { store[key] = value; };
    window.GM_registerMenuCommand = () => {};
    window.GM_xmlhttpRequest = options => {
      window.requestCount = (window.requestCount || 0) + 1;
      const timer = setTimeout(() => options.onload({ status: 200, responseText: JSON.stringify({ choices: [{ message: { content: JSON.stringify({ claims: [{ text: 'A supported summary.', evidence: ['cue-0'] }], segments: [] }) } }] }) }), 5);
      return { abort() { clearTimeout(timer); options.onabort(); } };
    };
  });
  await page.addScriptTag({ path: path.resolve(__dirname, '../../youtube-ai-companion.user.js') });
  await page.getByRole('button', { name: 'Video companion', exact: true }).click();
  await page.getByLabel('Caption text').fill('WEBVTT\n\n00:00.000 --> 00:05.000\nA supported summary.');
  await page.getByRole('button', { name: 'Import captions' }).click();
  await expect(page.locator('output')).toContainText('1 imported cues');
  await page.getByRole('button', { name: 'Summary', exact: true }).click();
  await expect(page.locator('output')).toContainText('Confirm transcript sharing');
  expect(await page.evaluate(() => window.requestCount || 0)).toBe(0);
  await page.getByRole('checkbox').check();
  await page.getByRole('button', { name: 'Summary', exact: true }).click();
  await expect(page.locator('article')).toContainText('A supported summary.');
  await expect(page.locator('output')).toContainText('Completed with g4f');
  await page.evaluate(() => { history.pushState({}, '', '/watch?v=other'); document.dispatchEvent(new Event('yt-navigate-finish')); });
  await expect(page.getByRole('checkbox')).not.toBeChecked();
  await expect(page.locator('output')).toContainText('Video changed');
});
