const { test, expect } = require('@playwright/test');
const path = require('node:path');
test('reads open transcript cues and sends their timestamps to the selected provider', async ({ page }) => {
  await page.route('https://www.youtube.com/**', route => route.fulfill({contentType:'text/html',body:'<html><body><ytd-transcript-segment-renderer><span class="segment-timestamp">0:01</span><span class="segment-text">First point.</span></ytd-transcript-segment-renderer><ytd-transcript-segment-renderer><span class="segment-timestamp">0:04</span><span class="segment-text">Second point.</span></ytd-transcript-segment-renderer></body></html>'}));
  await page.goto('https://www.youtube.com/watch?v=fixture');
  await page.evaluate(() => {
    window.GM_getValue = (k,d) => d;
    window.GM_setValue = () => {};
    window.GM_registerMenuCommand = () => {};
    window.GM_xmlhttpRequest = options => {
      window.sent = JSON.parse(options.data);
      queueMicrotask(() => options.onload({status:200,responseText:JSON.stringify({choices:[{message:{content:'{"claims":[],"segments":[]}'}}]})}));
      return {abort(){options.onabort();}};
    };
  });
  await page.addScriptTag({path:path.resolve(__dirname,'../../youtube-ai-companion.user.js')});
  await page.getByRole('button',{name:'Video companion',exact:true}).click();
  await page.getByRole('button',{name:'Read open transcript'}).click();
  await expect(page.locator('output')).toContainText('2 cues loaded');
  await page.getByRole('checkbox').check();
  await page.getByRole('button',{name:'Summary',exact:true}).click();
  await expect(page.locator('output')).toContainText('Completed with g4f');
  const sent = await page.evaluate(() => JSON.parse(window.sent.messages[1].content).transcript);
  expect(sent).toEqual([{id:'cue-0',start:1,end:4,text:'First point.'},{id:'cue-1',start:4,end:5,text:'Second point.'}]);
});
