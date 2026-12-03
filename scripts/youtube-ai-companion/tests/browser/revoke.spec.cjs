const { test, expect } = require('@playwright/test');
const path = require('node:path');
test('revoking sharing consent cancels an active provider request', async ({ page }) => {
  await page.route('https://www.youtube.com/**', r => r.fulfill({contentType:'text/html', body:'<html><body></body></html>'}));
  await page.goto('https://www.youtube.com/watch?v=fixture');
  await page.evaluate(() => {
    window.GM_getValue = (k,d) => d;
    window.GM_setValue = () => {};
    window.GM_registerMenuCommand = () => {};
    window.GM_xmlhttpRequest = o => ({abort(){window.wasAborted=true;o.onabort();}});
  });
  await page.addScriptTag({path:path.resolve(__dirname,'../../youtube-ai-companion.user.js')});
  await page.getByRole('button',{name:'Video companion',exact:true}).click();
  await page.getByLabel('Caption text').fill('WEBVTT\n\n00:00.000 --> 00:05.000\nTest caption.');
  await page.getByRole('button',{name:'Import captions'}).click();
  await page.getByRole('checkbox').check();
  await page.getByRole('button',{name:'Summary',exact:true}).click();
  await expect(page.locator('output')).toContainText('Analyzing');
  await page.getByRole('checkbox').uncheck();
  await expect(page.locator('output')).toContainText('Cancelled');
  expect(await page.evaluate(()=>window.wasAborted)).toBe(true);
});
