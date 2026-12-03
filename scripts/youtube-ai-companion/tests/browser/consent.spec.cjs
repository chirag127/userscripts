const { test, expect } = require('@playwright/test');
const path = require('node:path');

async function setup(page) {
  await page.route('https://www.youtube.com/**', route => route.fulfill({ contentType: 'text/html', body: '<html><body></body></html>' }));
  await page.goto('https://www.youtube.com/watch?v=fixture');
  await page.evaluate(() => {
    const store = {};
    window.GM_getValue = (k, d) => store[k] ?? d;
    window.GM_setValue = (k, v) => { store[k] = v; };
    window.GM_registerMenuCommand = () => {};
    window.GM_xmlhttpRequest = options => {
      window.requests = (window.requests || 0) + 1;
      return { abort() { options.onabort(); } };
    };
  });
  await page.addScriptTag({ path: path.resolve(__dirname, '../../youtube-ai-companion.user.js') });
  await page.getByRole('button', { name: 'Video companion', exact: true }).click();
  await page.getByLabel('Caption text').fill('WEBVTT\n\n00:00.000 --> 00:05.000\nFirst transcript.');
  await page.getByRole('button', { name: 'Import captions' }).click();
  await page.getByRole('checkbox', { name: /^Send this transcript/ }).check();
}

test('replacing captions cancels pending analysis and revokes sharing consent', async ({ page }) => {
  await setup(page);
  await page.getByRole('button', { name: 'Summary', exact: true }).click();
  await expect(page.locator('output')).toContainText('Analyzing');
  await page.getByRole('button', { name: 'Transcript', exact: true }).click();
  await page.getByLabel('Caption text').fill('WEBVTT\n\n00:01.000 --> 00:06.000\nReplacement transcript.');
  await page.getByRole('button', { name: 'Import captions' }).click();
  await expect(page.getByRole('checkbox', { name: /^Send this transcript/ })).not.toBeChecked();
  await expect(page.locator('output')).toContainText('imported cues');
  await page.getByRole('button', { name: 'Summary', exact: true }).click();
  await expect(page.locator('output')).toContainText('Confirm transcript sharing');
  expect(await page.evaluate(() => window.requests)).toBe(1);
});

test('changing provider destinations requires fresh sharing consent', async ({ page }) => {
  await setup(page);
  await page.getByRole('button', { name: 'Settings', exact: true }).click();
  await page.getByLabel('Ordered providers JSON').fill(JSON.stringify([{ id: 'custom', type: 'openai', endpoint: 'https://example.com/v1', model: 'chosen' }]));
  await page.getByRole('button', { name: 'Save provider order' }).click();
  await expect(page.getByRole('checkbox', { name: /^Send this transcript/ })).not.toBeChecked();
  await page.getByRole('button', { name: 'Summary', exact: true }).click();
  await expect(page.locator('output')).toContainText('Confirm transcript sharing');
  expect(await page.evaluate(() => window.requests || 0)).toBe(0);
});
