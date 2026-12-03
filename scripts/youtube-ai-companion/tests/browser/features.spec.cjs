const {test,expect}=require('@playwright/test');
const path=require('node:path');
async function setup(page){
 await page.route('https://www.youtube.com/**',r=>r.fulfill({contentType:'text/html',body:'<html><body><video></video></body></html>'}));
 await page.goto('https://www.youtube.com/watch?v=fixture');
 await page.evaluate(()=>{
  window.store={};window.sent=[];
  window.GM_getValue=(k,d)=>window.store[k]??d;window.GM_setValue=(k,v)=>{window.store[k]=v;};window.GM_registerMenuCommand=()=>{};
  const v=document.querySelector('video');Object.defineProperty(v,'duration',{value:100});Object.defineProperty(v,'paused',{value:false});
  window.GM_xmlhttpRequest=o=>{window.sent.push(JSON.parse(o.data));queueMicrotask(()=>o.onload({status:200,responseText:JSON.stringify({choices:[{message:{content:JSON.stringify({claims:[{text:'<img src=x onerror=alert(1)> Supported answer',evidence:['cue-0']}],segments:[{category:'sponsor',start:1,end:4,evidence:['cue-0']}]})}}]})}));return {abort(){o.onabort();}};};
 });
 for(const file of ['providers.js','transcript.js','app.js'])await page.addScriptTag({path:path.resolve(__dirname,'../..',file)});
 await page.getByRole('button',{name:'Video companion',exact:true}).click();
 await page.getByLabel('Caption text').fill('WEBVTT\n\n00:01.000 --> 00:04.000\nPaid for by our sponsor.');
 await page.getByRole('button',{name:'Import captions'}).click();
 await page.getByRole('checkbox').check();
}
test('source UI preserves tasks and chat per video and renders untrusted text safely',async({page})=>{
 await setup(page);
 for(const name of ['Chapters','Key takeaways','Glossary','Quiz']){await page.getByRole('button',{name,exact:true}).click();await expect(page.locator('output')).toContainText('Completed');}
 await expect(page.locator('#youtube-ai-companion img')).toHaveCount(0);
 await page.getByRole('button',{name:'Chat',exact:true}).click();
 await page.getByLabel('Question about this video').fill('First question');await page.getByRole('button',{name:'Ask',exact:true}).click();await expect(page.getByText('You: First question',{exact:true})).toBeVisible();
 await page.getByLabel('Question about this video').fill('Second question');await page.getByRole('button',{name:'Ask',exact:true}).click();await expect(page.getByText('You: Second question',{exact:true})).toBeVisible();
 expect(await page.evaluate(()=>JSON.parse(window.sent.at(-1).messages[1].content).history.length)).toBe(1);
 await page.evaluate(()=>{history.pushState({},'','/watch?v=other');document.dispatchEvent(new Event('yt-navigate-finish'));});
 await page.getByRole('button',{name:'Chat',exact:true}).click();await expect(page.getByText('You: First question',{exact:true})).toHaveCount(0);
 await page.evaluate(()=>{history.pushState({},'','/watch?v=fixture');document.dispatchEvent(new Event('yt-navigate-finish'));});
 await page.getByRole('button',{name:'Chat',exact:true}).click();await expect(page.getByText('You: First question',{exact:true})).toBeVisible();
 await page.getByRole('button',{name:'Quiz',exact:true}).click();expect(await page.evaluate(()=>window.sent.length)).toBe(6);
});
test('provider form orders endpoints without moving keys and revokes consent',async({page})=>{
 await setup(page);await page.getByRole('button',{name:'Settings',exact:true}).click();
 await page.getByLabel('g4f API key (optional)').fill('fixture-secret');await page.getByRole('button',{name:'Replace key for g4f'}).click();
 await page.getByRole('button',{name:'Add provider',exact:true}).click();
 await page.getByLabel('Provider name',{exact:true}).nth(1).fill('second');await page.getByLabel('Endpoint URL',{exact:true}).nth(1).fill('https://example.org/v1');await page.getByLabel('Model',{exact:true}).nth(1).fill('test-model');
 await page.getByRole('button',{name:'Move up',exact:true}).nth(1).click();await page.getByRole('button',{name:'Save providers',exact:true}).click();
 expect(await page.evaluate(()=>window.store['yac.providers'][0].id)).toBe('second');expect(await page.evaluate(()=>window.store['yac.key.https://example.org/v1'])).toBeUndefined();
 await expect(page.getByLabel('Send this transcript',{exact:false})).not.toBeChecked();
});
test('manual skips require review and SponsorBlock ownership prevents auto skipping',async({page})=>{
 await setup(page);await page.getByRole('button',{name:'Segments',exact:true}).click();
 await expect(page.getByRole('button',{name:'Skip this segment'})).toBeDisabled();await page.getByLabel('I reviewed this segment and its evidence').check();await page.getByRole('button',{name:'Skip this segment'}).click();expect(await page.evaluate(()=>document.querySelector('video').currentTime)).toBe(4);
 await page.getByRole('button',{name:'Settings',exact:true}).click();await expect(page.getByLabel('Tangents / jokes behavior')).toHaveValue('disabled');
 await page.getByLabel('Sponsor behavior',{exact:true}).selectOption('auto');await page.getByLabel('Sponsor color',{exact:true}).fill('#123456');await page.getByLabel('Sponsor color',{exact:true}).dispatchEvent('change');
 await page.getByRole('button',{name:'Segments',exact:true}).click();await expect(page.getByLabel('I reviewed this segment and its evidence')).toHaveCount(0);
 expect(await page.evaluate(()=>{const v=document.querySelector('video');v.currentTime=2;v.dispatchEvent(new Event('timeupdate'));return v.currentTime;})).toBe(2);
 await expect(page.getByRole('article').filter({hasText:'AI suggestion: sponsor'})).toHaveCSS('border-left-color','rgb(18, 52, 86)');
});
