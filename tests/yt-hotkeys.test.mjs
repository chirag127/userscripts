import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { JSDOM } from 'jsdom';

const source = readFileSync(new URL('../scripts/yt-hotkeys/yt-hotkeys.user.js', import.meta.url), 'utf8');
function boot(t, html = '', settings = {}) {
  const dom = new JSDOM(html, { url: 'https://m.youtube.com/watch?v=fixture', runScripts: 'outside-only' });
  t.after(() => dom.window.close());
  const w = dom.window;
  let popup;
  let menu;
  const pending = [];
  w.setTimeout = callback => pending.push(callback);
  w.Ytk = { VERSION: 'fixture', settings: () => settings, featureOn: () => settings.hotkeys !== false,
    saveSettings: patch => Object.assign(settings, patch), toast() {}, openSettings: value => { popup = value; } };
  w.GM_registerMenuCommand = (_, callback) => { menu = callback; };
  w.eval(source);
  return { w, settings, flush: () => pending.splice(0).forEach(callback => callback()), popup: () => { menu(); return popup; },
    key: (key, options = {}, target = w.document.body) => {
      const event = new w.KeyboardEvent('keydown', { key, bubbles: true, cancelable: true, ...options });
      target.dispatchEvent(event);
      return event;
    } };
}

test('legacy preset keeps six actions distinct and supports mobile fallback controls', t => {
  const app = boot(t, '<button aria-label="I like this"></button><button aria-label="Dislike this"></button><button class="ytp-next-button"></button><button class="ytp-prev-button"></button>');
  const clicks = [0, 0, 0, 0];
  app.w.document.querySelectorAll('button').forEach((button, i) => button.onclick = () => clicks[i]++);
  app.popup().actions.find(action => action.label.startsWith('Use legacy')).run();
  for (const key of ['s', 'd', 'n', 'p', 'a', 'x']) { assert.equal(app.key(key).defaultPrevented, true); app.flush(); }
  assert.deepEqual(clicks, [2, 2, 3, 1]);
});

test('combined action preserves an active reaction and still advances without reaction controls', t => {
  const app = boot(t, '<like-button-view-model><button aria-pressed="true"></button></like-button-view-model><button class="ytp-next-button"></button>');
  let reacted = 0;
  let advanced = 0;
  app.w.document.querySelector('like-button-view-model button').onclick = () => reacted++;
  app.w.document.querySelector('.ytp-next-button').onclick = () => advanced++;
  app.key('A', { shiftKey: true }); app.flush();
  assert.equal(reacted, 0); assert.equal(advanced, 1);
  app.w.document.querySelector('like-button-view-model').remove();
  assert.equal(app.key('A', { shiftKey: true }).defaultPrevented, true); app.flush();
  assert.equal(advanced, 2);
});

test('typing, composition, disabled controls, unavailable actions and disabled feature do not fire', t => {
  const app = boot(t, '<button class="ytp-next-button" disabled></button><div contenteditable><span id="edit">typing</span></div>');
  assert.equal(app.key('n').defaultPrevented, false);
  const button = app.w.document.querySelector('button');
  let count = 0; button.onclick = () => count++; button.disabled = false;
  app.key('n', {}, app.w.document.querySelector('#edit'));
  app.key('n', { isComposing: true });
  app.settings.hotkeys = false; app.key('n');
  assert.equal(count, 0);
  app.settings.hotkeys = true; app.key('n');
  assert.equal(count, 1);
});

test('reactions do not repeat, navigation repeat can be disabled, and modified keys are distinct', t => {
  const app = boot(t, '<button aria-label="Like"></button><button class="ytp-next-button"></button>');
  let count = 0; app.w.document.querySelectorAll('button').forEach(button => button.onclick = () => count++);
  app.key('a', { repeat: true }); app.key('a', { ctrlKey: true });
  app.settings.hotkeyRepeatSeek = false; app.key('n', { repeat: true });
  assert.equal(count, 0);
  app.settings.hotkeyRepeatSeek = true; app.key('n', { repeat: true });
  assert.equal(count, 1);
});
