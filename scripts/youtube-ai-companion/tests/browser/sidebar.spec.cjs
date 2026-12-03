const {test,expect}=require('@playwright/test');
const path=require('node:path');
async function setup(page, category='sponsor'){
 await page.route('https://www.youtube.com/**',r=>r.fulfill({contentType:'text/html',body:'<html><body><ytd-watch-flexy><div id="movie_player"><video></video><div class="ytp-progress-bar-container" style="position:relative;width:600px;height:12px"></div></div><div id="secondary-inner" style="width:400px"><div id="related">Recommendations</div></div><div id="below"></div></ytd-watch-flexy></body></html>'}));
 await page.goto('https://www.youtube.com/watch?v=fixture');
 await page.evaluate(category=>{
  window.fixtureCategory=category;
  window.store={'yac.playbackOwner':'companion','yac.categories':{sponsor:{mode:'auto'}}};
  window.GM_getValue=(k,d)=>window.store[k]??d;window.GM_setValue=(k,v)=>window.store[k]=v;window.GM_registerMenuCommand=()=>{};
  const v=document.querySelector('video');Object.defineProperty(v,'duration',{value:100});Object.defineProperty(v,'paused',{value:false});Object.defineProperty(v,'seeking',{value:false});
  window.GM_xmlhttpRequest=o=>{queueMicrotask(()=>o.onload({status:200,responseText:JSON.stringify({choices:[{message:{content:JSON.stringify({claims:[],segments:[{category:window.fixtureCategory,start:1,end:4,evidence:['cue-0']}]})}}]})}));return {abort(){o.onabort();}};};
 }, category);
 await page.addScriptTag({path:path.resolve(__dirname,'../../youtube-ai-companion.user.js')});
}
for (const category of ['chapter', 'highlight']) {
 test(category+' never automatically skips even with stored auto preference', async ({page})=>{
  await setup(page, category);
  await page.evaluate(()=>{window.store['yac.categories']={chapter:{mode:'auto'},highlight:{mode:'auto'},poi_highlight:{mode:'auto'}};});
  await analyze(page);
  await expect(page.getByRole('button',{name:'Skip this segment',exact:true})).toHaveCount(0);
  expect(await page.evaluate(()=>{const v=document.querySelector('video');v.currentTime=2;v.dispatchEvent(new Event('timeupdate'));return v.currentTime;})).toBe(2);
 });
}
test('unsupported full-video labels are rejected and cannot skip',async({page})=>{
 await setup(page,'exclusive_access');
 await page.getByRole('button',{name:'Video companion',exact:true}).click();
 await page.getByLabel('Caption text').fill('WEBVTT\n\n00:01.000 --> 00:04.000\nPaid sponsor.');
 await page.getByRole('button',{name:'Import captions'}).click();
 await page.getByLabel('Send this transcript',{exact:false}).check();
 await page.getByRole('button',{name:'Segments',exact:true}).click();
 await expect(page.locator('output')).not.toContainText('Analyzing');
 await expect(page.locator('#yac-timeline-markers span')).toHaveCount(0);
 expect(await page.evaluate(()=>{const v=document.querySelector('video');v.currentTime=2;v.dispatchEvent(new Event('timeupdate'));return v.currentTime;})).toBe(2);
});
async function analyze(page){
 await page.getByRole('button',{name:'Video companion',exact:true}).click();
 await page.getByLabel('Caption text').fill('WEBVTT\n\n00:01.000 --> 00:04.000\nPaid sponsor.');
 await page.getByRole('button',{name:'Import captions'}).click();await page.getByLabel('Send this transcript',{exact:false}).check();await page.getByRole('button',{name:'Segments',exact:true}).click();await expect(page.locator('output')).toContainText('Completed');
}
test('sidebar mounts first, remounts once, follows theme and collapses',async({page})=>{
 await setup(page);await expect(page.locator('#secondary-inner > #youtube-ai-companion:first-child')).toHaveCount(1);
 await expect(page.locator('#youtube-ai-companion')).toHaveCSS('position','static');
 await page.evaluate(()=>{document.querySelector('#secondary-inner').remove();const n=document.createElement('div');n.id='secondary-inner';document.querySelector('ytd-watch-flexy').append(n);document.documentElement.setAttribute('dark','');});
 await expect(page.locator('#secondary-inner > #youtube-ai-companion')).toHaveCount(1);await expect(page.locator('#youtube-ai-companion')).toHaveAttribute('data-dark','');
 await page.getByRole('button',{name:'Video companion',exact:true}).click();await expect(page.getByLabel('Caption text')).toBeVisible();await page.getByRole('button',{name:'Video companion',exact:true}).click();await expect(page.getByLabel('Caption text')).toBeHidden();
 await page.evaluate(()=>document.querySelector('#secondary-inner').remove());await expect(page.locator('#below > #youtube-ai-companion')).toHaveCount(1);
});
test('local markers and automatic skips respect ads, owner and stale URL',async({page})=>{
 await setup(page);await analyze(page);
 await expect(page.locator('#yac-timeline-markers span')).toHaveCount(1);await expect(page.locator('#yac-timeline-markers span')).toHaveCSS('background-color','rgb(0, 212, 0)');
 await expect(page.getByLabel('I reviewed this segment and its evidence')).toHaveCount(0);
 const tick=()=>page.evaluate(()=>{const v=document.querySelector('video');v.currentTime=2;v.dispatchEvent(new Event('timeupdate'));return v.currentTime;});
 expect(await tick()).toBe(4);
 await page.evaluate(()=>document.querySelector('#movie_player').classList.add('ad-showing'));expect(await tick()).toBe(2);await expect(page.locator('#yac-timeline-markers span')).toHaveCount(0);
 await page.evaluate(()=>{document.querySelector('#movie_player').classList.remove('ad-showing');window.store['yac.playbackOwner']='sponsorblock';});expect(await tick()).toBe(2);
 await page.evaluate(()=>{window.store['yac.playbackOwner']='companion';history.pushState({},'','/watch?v=other');});expect(await tick()).toBe(2);
 await page.evaluate(()=>document.dispatchEvent(new Event('yt-navigate-finish')));await expect(page.locator('#yac-timeline-markers span')).toHaveCount(0);
});
