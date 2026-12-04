import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { webcrypto } from 'node:crypto';
import { JSDOM } from 'jsdom';

const source = readFileSync(new URL('../scripts/yt-multiselect/yt-multiselect.user.js', import.meta.url), 'utf8');
const ids = ['abcdefghijk', 'bcdefghijkl', 'cdefghijklm', 'defghijklmn'];
const endpoint = (token, id) => ({ feedbackEndpoint: { feedbackToken: token, contentId: id } });
const oldItem = (label, token, id) => ({ menuServiceItemRenderer: {
  text: { runs: [{ text: label }] }, serviceEndpoint: endpoint(token, id),
} });
const newItem = (label, token, id) => ({ listItemViewModel: {
  title: { content: label }, rendererContext: { commandContext: { onTap: { innertubeCommand: endpoint(token, id) } } },
} });

function boot(t, items, reply = () => ({ feedbackResponses: [{ isProcessed: true }] })) {
  const dom = new JSDOM('<body></body>', { url: 'https://www.youtube.com/', runScripts: 'outside-only' });
  t.after(() => dom.window.close());
  const w = dom.window;
  const requests = [], confirmations = [], delays = [];
  Object.defineProperty(w.crypto, 'subtle', { value: webcrypto.subtle });
  w.TextEncoder = TextEncoder;
  w.document.cookie = 'SAPISID=fixture';
  w.GM_getValue = () => null;
  w.GM_registerMenuCommand = () => {};
  w.requestAnimationFrame = () => 0;
  w.setTimeout = (fn, ms) => { delays.push(ms); queueMicrotask(fn); return 1; };
  w.confirm = text => { confirmations.push(text); return true; };
  w.fetch = async (url, init) => {
    const request = { url, body: JSON.parse(init.body) };
    requests.push(request);
    const body = await reply(request, w);
    return { ok: true, json: async () => body };
  };
  const cards = items.map(({ id, data, childData }) => {
    const card = w.document.createElement('ytd-rich-item-renderer');
    card.innerHTML = `<a id="thumbnail" href="/watch?v=${id}">Video</a><button-view-model></button-view-model>`;
    card.data = data;
    if (childData) card.querySelector('button-view-model').data = childData;
    w.document.body.append(card);
    return card;
  });
  w.eval(source);
  w.document.getElementById('yt-ms-fab').click();
  w.document.querySelector('[title="Select all loaded"]').click();
  const run = () => {
    w.document.querySelector('[title="More actions"]').click();
    const item = [...w.document.querySelectorAll('div')].find(el => el.textContent === '🚫Not interested in selected');
    assert.ok(item, 'bulk menu action exists');
    item.click();
  };
  const status = () => w.document.querySelector('span[data-status]')?.dataset.status || '';
  const settled = async () => {
    for (let attempt = 0; attempt < 100; attempt++) {
      if (/^(Not interested:|Cancelled\.|No selected)/.test(status())) return status();
      await new Promise(resolve => setTimeout(resolve, 5));
    }
    assert.fail(`Action did not settle: ${status()}`);
  };
  return { w, cards, requests, confirmations, delays, run, status, settled };
}

test('bulk feedback resolves both menu formats, deduplicates cards and keeps channel feedback separate', async t => {
  const app = boot(t, [
    { id: ids[0], data: { items: [oldItem("Don't recommend channel", 'channel', ids[0]), oldItem('Not interested', 'first', ids[0])] } },
    { id: ids[0], data: oldItem('Not interested', 'first', ids[0]) },
    { id: ids[1], childData: { onTap: { sheet: [newItem('Not interested', 'second', ids[1])] } } },
    { id: ids[2], data: oldItem("Don't recommend channel", 'channel-only', ids[2]) },
  ]);
  app.run();
  assert.match(await app.settled(), /2 confirmed · 0 failed · 0 unconfirmed · 1 unresolved/);
  assert.deepEqual(app.requests.map(r => r.body.feedbackTokens), [['first'], ['second']]);
  assert.ok(app.requests.every(r => new URL(r.url).pathname === '/youtubei/v1/feedback'));
  assert.match(app.confirmations[0], /Mark 2 selected/);
  assert.match(app.confirmations[0], /1 unavailable/);
  assert.equal(app.delays.length, 1);
  assert.ok(app.delays[0] >= 300);
  assert.ok(app.cards.slice(0, 3).every(c => c.style.display === 'none'));
  assert.equal(app.cards[3].style.display, '');
  assert.deepEqual([...app.w.document.querySelectorAll('.ytms-cb')].map(c => c.textContent), ['', '', '', '✓']);
});

test('cancelled confirmation sends nothing; ambiguous or wrong-video tokens remain unresolved', async t => {
  const app = boot(t, [
    { id: ids[0], data: oldItem('Not interested', 'valid', ids[0]) },
    { id: ids[1], data: { items: [oldItem('Not interested', 'a', ids[1]), newItem('Not interested', 'b', ids[1])] } },
    { id: ids[2], data: oldItem('Not interested', 'wrong', ids[3]) },
  ]);
  app.w.confirm = text => { assert.match(text, /Mark 1 selected/); assert.match(text, /2 unavailable/); return false; };
  app.run();
  assert.equal(await app.settled(), 'Cancelled.');
  assert.equal(app.requests.length, 0);
  assert.ok(app.cards.every(c => c.style.display === ''));
});

test('failed and unconfirmed receipts stay selected and do not prevent later success', async t => {
  const app = boot(t, ids.map((id, i) => ({ id, data: oldItem('Not interested', String(i), id) })), request => {
    switch (request.body.feedbackTokens[0]) {
      case '0': return { feedbackResponses: [{ isProcessed: false }] };
      case '1': return { actions: [] };
      case '2': throw new Error('network failed');
      default: return { feedbackResponses: [{ isProcessed: true }] };
    }
  });
  app.run();
  assert.match(await app.settled(), /1 confirmed · 2 failed · 1 unconfirmed · 0 unresolved/);
  assert.deepEqual(app.cards.map(c => c.style.display), ['', '', '', 'none']);
});

test('duplicate runs are blocked and navigation cancels remaining requests', async t => {
  let finish;
  const app = boot(t, ids.slice(0, 2).map(id => ({ id, data: oldItem('Not interested', id, id) })), () => new Promise(resolve => { finish = resolve; }));
  app.run();
  app.run();
  assert.match(app.status(), /already running/);
  for (let attempt = 0; !finish && attempt < 100; attempt++) await new Promise(resolve => setTimeout(resolve, 5));
  assert.ok(finish);
  app.w.history.pushState({}, '', '/feed/subscriptions');
  finish({ feedbackResponses: [{ isProcessed: true }] });
  assert.match(await app.settled(), /1 cancelled after navigation/);
  assert.equal(app.requests.length, 1);
});

test('recycled card data is rechecked before each feedback write', async t => {
  let app;
  app = boot(t, ids.slice(0, 2).map(id => ({ id, data: oldItem('Not interested', id, id) })), () => {
    app.cards[1].querySelector('a').href = '/watch?v=' + ids[2];
    return { feedbackResponses: [{ isProcessed: true }] };
  });
  app.run();
  assert.match(await app.settled(), /1 confirmed · 0 failed · 1 unconfirmed/);
  assert.equal(app.requests.length, 1);
  assert.equal(app.cards[1].style.display, '');
});
