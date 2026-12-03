const { test, expect } = require('@playwright/test');
const path = require('node:path');
const artifact = path.resolve(__dirname, '../../youtube-ai-companion.user.js');
async function setup(page, url = '/watch?v=fixture') {
  await page.route('https://www.youtube.com/**', route => route.fulfill({contentType:'text/html',body:'<html><body><video></video></body></html>'}));
  await page.goto('https://www.youtube.com' + url);
  await page.evaluate(() => {
    const store = {};
    window.GM_getValue = (k, d) => store[k] ?? d;
    window.GM_setValue = (k, v) => { store[k] = v; };
    window.GM_registerMenuCommand = () => {};
    window.GM_xmlhttpRequest = options => {
      window.requests = (window.requests || 0) + 1;
      return {abort() { options.onabort(); }};
    };
  });
  await page.addScriptTag({path:artifact});
}
test('home page hides the companion; watch navigation shows one instance', async ({page}) => {
  await setup(page, '/');
  await expect(page.locator('#youtube-ai-companion')).toBeHidden();
  await page.evaluate(() => {history.pushState({}, '', '/watch?v=fixture'); document.dispatchEvent(new Event('yt-navigate-finish'));});
  await expect(page.getByRole('button', {name:'Video companion',exact:true})).toBeVisible();
  await page.addScriptTag({path:artifact});
  await expect(page.locator('#youtube-ai-companion')).toHaveCount(1);
});
test('navigation cancels a pending request without overwriting the new video status', async ({page}) => {
  await setup(page);
  await page.getByRole('button',{name:'Video companion',exact:true}).click();
  await page.getByLabel('Caption text').fill('WEBVTT\n\n00:00.000 --> 00:05.000\nHello.');
  await page.getByRole('button',{name:'Import captions'}).click();
  await page.getByRole('checkbox').check();
  await page.getByRole('button',{name:'Summary',exact:true}).click();
  await expect(page.locator('output')).toContainText('Analyzing');
  await page.evaluate(() => {history.pushState({}, '', '/watch?v=next'); document.dispatchEvent(new Event('yt-navigate-finish'));});
  await expect(page.locator('output')).toContainText('Video changed');
  await expect(page.getByRole('checkbox')).not.toBeChecked();
  await page.getByRole('button',{name:'Summary',exact:true}).click();
  await expect(page.locator('output')).toContainText('Load a transcript first');
  expect(await page.evaluate(() => window.requests)).toBe(1);
});
