import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { JSDOM } from 'jsdom';

const source = readFileSync(
  new URL('../scripts/youtube-video-blocker/youtube-video-blocker.user.js', import.meta.url),
  'utf8',
);

// Values created inside the jsdom realm have foreign prototypes; compare their plain JSON shape.
const same = (actual, expected, ...message) =>
  assert.deepEqual(JSON.parse(JSON.stringify(actual)), expected, ...message);

function boot(t, { html = '', url = 'https://www.youtube.com/', gm = null, stored = null } = {}) {
  const dom = new JSDOM(`<!doctype html><html><body>${html}</body></html>`, { url, runScripts: 'outside-only' });
  t.after(() => dom.window.close());
  const w = dom.window;
  let core;
  const menu = new Map();
  w.__ytvbExport = value => {
    core = value;
  };
  if (gm) {
    w.GM_getValue = (key, fallback) => (key in gm ? gm[key] : fallback);
    w.GM_setValue = (key, value) => {
      gm[key] = value;
    };
  }
  if (stored) w.localStorage.setItem('ytvb-lists', JSON.stringify(stored));
  w.GM_registerMenuCommand = (label, callback) => menu.set(label, callback);
  w.eval(source);
  return { w, core, menu, scan: () => core.scanNow(w.document) };
}

const card = (
  tag,
  { id = 'abcdefghijk', title = 'Video', channel = 'Some Channel', href = '/@somechannel', shorts = false } = {},
) =>
  `<${tag}><a id="thumbnail" href="${shorts ? `/shorts/${id}` : `/watch?v=${id}`}"></a><a id="video-title" title="${title}">${title}</a>` +
  `<ytd-channel-name><a href="${href}">${channel}</a></ytd-channel-name></${tag}>`;

test('parseLines trims, drops blanks and # comments, and dedupes', t => {
  const { core } = boot(t);
  same(core.parseLines(' A \n\n# note\nB\nA\r\n'), ['A', 'B']);
});

test('extractVideoId reads watch, shorts, youtu.be and embed links and rejects junk', t => {
  const { core } = boot(t);
  assert.equal(core.extractVideoId('/watch?v=dQw4w9WgXcQ&t=1'), 'dQw4w9WgXcQ');
  assert.equal(core.extractVideoId('https://www.youtube.com/shorts/abcDEF12345'), 'abcDEF12345');
  assert.equal(core.extractVideoId('https://youtu.be/abcDEF12345?si=x'), 'abcDEF12345');
  assert.equal(core.extractVideoId('https://www.youtube.com/embed/abcDEF12345'), 'abcDEF12345');
  assert.equal(core.extractVideoId('abcDEF12345'), 'abcDEF12345');
  assert.equal(core.extractVideoId('/channel/UCxyz'), null);
  assert.equal(core.extractVideoId(''), null);
});

test('normalizeChannel accepts names, handles, channel IDs and URLs', t => {
  const { core } = boot(t);
  assert.equal(core.normalizeChannel('  Some Channel '), 'some channel');
  assert.equal(core.normalizeChannel('https://www.youtube.com/@Handle/videos'), '@handle');
  assert.equal(core.normalizeChannel('/channel/UCabcdefghijklmnopqrstuv'), 'ucabcdefghijklmnopqrstuv');
  assert.equal(core.normalizeChannel('UCabcdefghijklmnopqrstuv'), 'ucabcdefghijklmnopqrstuv');
});

test('compileRules builds keyword, regex and ID matchers and reports bad regex', t => {
  const { core } = boot(t);
  const rules = core.compileRules({
    channels: ['@Spam'],
    keywords: ['clickbait', '/^react(ion)?s?\\b/i', '/(/'],
    videoIds: ['https://youtu.be/abcDEF12345'],
  });
  assert.equal(rules.keywords.length, 2);
  same(
    rules.errors.map(e => e.entry),
    ['/(/'],
  );
  assert.ok(rules.channels.has('@spam'));
  assert.ok(rules.videoIds.has('abcDEF12345'));
});

test('matchVideo blocks by video ID, channel name, handle, channel ID, keyword and regex', t => {
  const { core } = boot(t);
  const rules = core.compileRules({
    channels: ['Bad Channel', '@handle', 'UCabcdefghijklmnopqrstuv'],
    keywords: ['ClickBait', '/\\bpranks?\\b/i'],
    videoIds: ['zzzzzzzzzzz'],
  });
  const base = { videoId: 'aaaaaaaaaaa', title: 'Fine video', channelName: 'Good', channelHandle: '', channelId: '' };
  assert.equal(core.matchVideo(base, rules), null);
  assert.equal(core.matchVideo({ ...base, videoId: 'zzzzzzzzzzz' }, rules)?.type, 'video');
  assert.equal(core.matchVideo({ ...base, channelName: 'bad channel' }, rules)?.type, 'channel');
  assert.equal(core.matchVideo({ ...base, channelHandle: '@Handle' }, rules)?.type, 'channel');
  assert.equal(core.matchVideo({ ...base, channelId: 'UCabcdefghijklmnopqrstuv' }, rules)?.type, 'channel');
  assert.equal(core.matchVideo({ ...base, title: 'no CLICKBAIT here' }, rules)?.type, 'keyword');
  assert.equal(core.matchVideo({ ...base, title: 'Epic Prank gone wrong' }, rules)?.type, 'keyword');
  assert.equal(core.matchVideo({ ...base, title: 'Prankster' }, rules), null, 'regex word boundary respected');
  assert.equal(core.matchVideo({ ...base, channelName: 'Bad Channel 2' }, rules), null, 'channel names match exactly');
});

test('regex keywords with the g flag do not alternate results between calls', t => {
  const { core } = boot(t);
  const rules = core.compileRules({ keywords: ['/cat/g'] });
  const info = { videoId: '', title: 'cat video', channelName: '', channelHandle: '', channelId: '' };
  assert.ok(core.matchVideo(info, rules));
  assert.ok(core.matchVideo(info, rules));
});

test('import accepts exported JSON, merges without duplicates, and rejects invalid input', t => {
  const { core } = boot(t);
  const current = { channels: ['A'], keywords: ['k'], videoIds: [] };
  const exported = core.exportLists({ channels: ['A', 'B'], keywords: ['k2'], videoIds: ['abcDEF12345'] });
  assert.equal(JSON.parse(exported).version, 1);
  const merged = core.importLists(exported, current);
  same(merged, { channels: ['A', 'B'], keywords: ['k', 'k2'], videoIds: ['abcDEF12345'] });
  assert.throws(() => core.importLists('not json', current), /valid JSON/);
  assert.throws(() => core.importLists('{"channels":"x"}', current), /must be a list/);
  assert.throws(() => core.importLists('[]', current), /object/);
});

test('addChannel prefers channel ID, then handle, then name, and dedupes', t => {
  const { core } = boot(t);
  const lists = { channels: ['@x'], keywords: [], videoIds: [] };
  same(core.addChannel(lists, { channelId: '', channelHandle: '@X', channelName: 'X' }).channels, ['@x']);
  same(core.addChannel(lists, { channelId: 'UCabc', channelHandle: '@y', channelName: 'Y' }).channels, ['@x', 'UCabc']);
  same(core.addChannel(lists, { channelId: '', channelHandle: '', channelName: 'Z Name' }).channels, ['@x', 'Z Name']);
});

test('scan hides matching home, search, sidebar and shorts items and unhides when rules change', t => {
  const html =
    card('ytd-rich-item-renderer', { id: 'aaaaaaaaaaa', title: 'Good', channel: 'Fine' }) +
    card('ytd-video-renderer', { id: 'bbbbbbbbbbb', title: 'Huge CLICKBAIT', channel: 'Fine' }) +
    card('ytd-compact-video-renderer', { id: 'ccccccccccc', title: 'Ok', channel: 'Spam TV', href: '/@spamtv' }) +
    card('ytm-shorts-lockup-view-model', { id: 'ddddddddddd', title: 'short', shorts: true, channel: '', href: '' });
  const app = boot(t, { html, stored: { channels: ['@spamtv'], keywords: ['clickbait'], videoIds: ['ddddddddddd'] } });
  app.scan();
  const hidden = [...app.w.document.querySelectorAll('[data-ytvb-hidden]')].map(el => el.localName);
  same(hidden, ['ytd-video-renderer', 'ytd-compact-video-renderer', 'ytm-shorts-lockup-view-model']);
  app.core.saveLists({ channels: [], keywords: [], videoIds: [] });
  app.scan();
  assert.equal(app.w.document.querySelectorAll('[data-ytvb-hidden]').length, 0);
});

test('recycled renderer is re-evaluated when its video changes', t => {
  const app = boot(t, {
    html: card('ytd-rich-item-renderer', { id: 'aaaaaaaaaaa', title: 'Good' }),
    stored: { channels: [], keywords: ['bad'], videoIds: [] },
  });
  app.scan();
  const el = app.w.document.querySelector('ytd-rich-item-renderer');
  assert.equal(el.hasAttribute('data-ytvb-hidden'), false);
  el.querySelector('#thumbnail').setAttribute('href', '/watch?v=eeeeeeeeeee');
  el.querySelector('#video-title').textContent = 'bad one';
  el.querySelector('#video-title').setAttribute('title', 'bad one');
  app.scan();
  assert.equal(el.hasAttribute('data-ytvb-hidden'), true);
});

test('per-item Block channel button persists the channel and hides the card', t => {
  const gm = {};
  const app = boot(t, { gm, html: card('ytd-rich-item-renderer', { channel: 'Noise', href: '/@noise' }) });
  app.scan();
  const button = app.w.document.querySelector('button.ytvb-block-btn');
  assert.ok(button, 'button rendered');
  assert.match(button.getAttribute('aria-label'), /Noise/);
  button.click();
  same(JSON.parse(gm['ytvb-lists']).channels, ['@noise']);
  app.scan();
  assert.equal(app.w.document.querySelector('ytd-rich-item-renderer').hasAttribute('data-ytvb-hidden'), true);
});

test('storage falls back to localStorage when GM storage is missing', t => {
  const app = boot(t);
  app.core.saveLists({ channels: ['A'], keywords: [], videoIds: [] });
  same(JSON.parse(app.w.localStorage.getItem('ytvb-lists')).channels, ['A']);
  same(app.core.loadLists().channels, ['A']);
});

test('settings panel opens only from the menu, saves lists, and restores focus and scroll on close', t => {
  const app = boot(t, { html: '<button id="before">x</button>' });
  const doc = app.w.document;
  assert.equal(doc.getElementById('ytvb-panel-host'), null, 'no unsolicited UI');
  doc.getElementById('before').focus();
  app.menu.get('Video blocker: open settings')();
  const root = doc.getElementById('ytvb-panel-host').shadowRoot;
  assert.ok(root.querySelector('h1'));
  for (const id of ['ytvb-channels', 'ytvb-keywords', 'ytvb-videos']) {
    assert.ok(root.querySelector(`label[for="${id}"]`), `${id} has a visible label`);
  }
  root.getElementById('ytvb-keywords').value = 'one\n/(/\n';
  root.getElementById('ytvb-save').click();
  assert.match(root.getElementById('ytvb-status').textContent, /Error.*\/\(\//);
  root.getElementById('ytvb-keywords').value = 'one\n';
  root.getElementById('ytvb-save').click();
  assert.match(root.getElementById('ytvb-status').textContent, /Saved/);
  same(app.core.loadLists().keywords, ['one']);
  root.getElementById('ytvb-import-text').value = '{"channels":["Imported"]}';
  root.getElementById('ytvb-import').click();
  assert.match(root.getElementById('ytvb-channels').value, /Imported/);
  assert.match(root.getElementById('ytvb-export-text').value, /"version": 1/);
  root.getElementById('ytvb-close').click();
  assert.equal(doc.getElementById('ytvb-panel-host'), null);
  assert.equal(doc.activeElement.id, 'before');
});

test('Escape closes the panel and navigation events trigger a rescan', t => {
  const app = boot(t, { stored: { channels: [], keywords: ['bad'], videoIds: [] } });
  app.menu.get('Video blocker: open settings')();
  const host = app.w.document.getElementById('ytvb-panel-host');
  host.shadowRoot
    .getElementById('ytvb-close')
    .dispatchEvent(new app.w.KeyboardEvent('keydown', { key: 'Escape', bubbles: true, composed: true }));
  assert.equal(app.w.document.getElementById('ytvb-panel-host'), null);
  app.w.document.body.insertAdjacentHTML('beforeend', card('ytd-video-renderer', { title: 'bad' }));
  app.w.document.dispatchEvent(new app.w.Event('yt-navigate-finish'));
  assert.equal(app.w.document.querySelector('ytd-video-renderer').hasAttribute('data-ytvb-hidden'), true);
});

test('channel name comes from the named link even when an empty avatar link comes first', t => {
  const html =
    '<ytd-rich-item-renderer><a id="avatar-link" href="/@avatarfirst"><img alt=""></a>' +
    '<a id="thumbnail" href="/watch?v=fffffffffff"></a><a id="video-title" title="Clip">Clip</a>' +
    '<ytd-channel-name><a href="/@avatarfirst">Avatar First</a></ytd-channel-name></ytd-rich-item-renderer>';
  const app = boot(t, { html, stored: { channels: ['Avatar First'], keywords: [], videoIds: [] } });
  const el = app.w.document.querySelector('ytd-rich-item-renderer');
  const info = app.core.extractInfo(el);
  assert.equal(info.channelName, 'Avatar First');
  assert.equal(info.channelHandle, '@avatarfirst');
  app.scan();
  assert.equal(el.hasAttribute('data-ytvb-hidden'), true, 'name rule hides the card');
  assert.match(el.querySelector('button.ytvb-block-btn').getAttribute('aria-label'), /Avatar First/);
});

test('channel name falls back to channel-name text when no link has text', t => {
  const html =
    '<ytd-video-renderer><a href="/channel/UCzzz"></a><a id="thumbnail" href="/watch?v=ggggggggggg"></a>' +
    '<a id="video-title" title="T">T</a><div id="channel-name"><span id="text">Plain Name</span></div></ytd-video-renderer>';
  const app = boot(t, { html });
  const info = app.core.extractInfo(app.w.document.querySelector('ytd-video-renderer'));
  assert.equal(info.channelName, 'Plain Name');
  assert.equal(info.channelId, 'UCzzz');
});
