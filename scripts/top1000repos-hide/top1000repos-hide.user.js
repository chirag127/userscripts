// ==UserScript==
// @name         Top1000Repos Hide Repositories
// @namespace    https://github.com/chirag127
// @version      1.1.0
// @description  Clear native hide controls and opt-in secret Gist sync, including restores.
// @match        https://top1000repos.com/*
// @run-at       document-idle
// @grant        GM_getValue
// @grant        GM_setValue
// @grant        GM_registerMenuCommand
// @grant        GM_xmlhttpRequest
// @connect      api.github.com
// @license      MIT
// @downloadURL  https://raw.githubusercontent.com/chirag127/userscripts/main/scripts/top1000repos-hide/top1000repos-hide.user.js
// @updateURL  https://raw.githubusercontent.com/chirag127/userscripts/main/scripts/top1000repos-hide/top1000repos-hide.user.js
// @homepageURL  https://github.com/chirag127/userscripts/tree/main/scripts/top1000repos-hide
// @supportURL  https://github.com/chirag127/userscripts/issues
// ==/UserScript==

(() => {
  'use strict';
  const KEY = 'repo_id_blacklist';
  const PREFIX = 'top1000repos-device-';
  const STATE = 'top1000repos.sync.v1';
  const get = (key, fallback) => typeof GM_getValue === 'function' ? GM_getValue(key, fallback) : fallback;
  const config = () => get('syncConfig', { enabled: false, token: '', gist: '' });
  let busy = false;
  let message = 'Cloud sync is off.';
  let status;
  const tell = text => { message = text; if (status) status.textContent = text; };
  function nativeIds() {
    const ids = JSON.parse(localStorage.getItem(KEY) || '[]');
    if (!Array.isArray(ids) || ids.some(id => !Number.isSafeInteger(id) || id <= 0)) throw Error('Invalid native hidden list; nothing was uploaded.');
    return [...new Set(ids)].sort((a, b) => a - b);
  }
  function state() {
    const raw = localStorage.getItem(STATE);
    if (!raw) return { device: crypto.randomUUID(), clock: 0, events: {}, seen: [] };
    const saved = JSON.parse(raw);
    if (!/^[a-zA-Z0-9-]{1,80}$/.test(saved.device) || !Number.isSafeInteger(saved.clock) || saved.clock < 0 || !Array.isArray(saved.seen) || saved.seen.some(id => !Number.isSafeInteger(id) || id <= 0)) throw Error('Invalid local sync state; sync stopped.');
    validate({ version: 1, events: saved.events });
    return saved;
  }
  function capture(s) {
    const ids = nativeIds();
    const before = new Set(s.seen);
    const after = new Set(ids);
    for (const id of new Set([...before, ...after])) {
      if (before.has(id) !== after.has(id)) s.events[id] = { hidden: after.has(id), clock: ++s.clock, device: s.device };
    }
    s.seen = ids;
    localStorage.setItem(STATE, JSON.stringify(s));
    return s;
  }
  function validate(doc) {
    if (!doc || doc.version !== 1 || !doc.events || Array.isArray(doc.events) || typeof doc.events !== 'object') throw Error('Unsupported cloud data; sync stopped.');
    for (const [id, event] of Object.entries(doc.events)) {
      if (!/^[1-9]\d*$/.test(id) || !Number.isSafeInteger(Number(id)) || !event || typeof event.hidden !== 'boolean' || !Number.isSafeInteger(event.clock) || event.clock < 1 || !/^[a-zA-Z0-9-]{1,80}$/.test(event.device)) throw Error('Invalid cloud record; sync stopped.');
    }
    return doc.events;
  }
  function merge(target, source) {
    for (const [id, event] of Object.entries(source)) {
      const old = target[id];
      if (!old || event.clock > old.clock || (event.clock === old.clock && event.device > old.device)) target[id] = event;
    }
    return target;
  }
  function request(cfg, method, path, data) {
    return new Promise((resolve, reject) => {
      GM_xmlhttpRequest({ method, url: `https://api.github.com${path}`, timeout: 30000,
        headers: { Accept: 'application/vnd.github+json', Authorization: `Bearer ${cfg.token}`, 'Content-Type': 'application/json', 'X-GitHub-Api-Version': '2022-11-28' },
        data: data ? JSON.stringify(data) : undefined,
        onload: response => {
          if (response.status < 200 || response.status >= 300) return reject(Error(`GitHub returned HTTP ${response.status}. Check token permissions and Gist ID.`));
          try { resolve(JSON.parse(response.responseText)); } catch { reject(Error('GitHub returned invalid JSON.')); }
        }, onerror: () => reject(Error('GitHub connection failed. Local changes are retained.')),
        ontimeout: () => reject(Error('GitHub timed out. Local changes are retained.'))
      });
    });
  }
  async function sync() {
    const cfg = config();
    if (!cfg.enabled || busy) return;
    if (!cfg.token || !/^[a-f0-9]{20,64}$/i.test(cfg.gist)) { tell('Enter a token and valid Gist ID in Settings.'); return; }
    if (!navigator.locks) { tell('This browser lacks Web Locks; sync is disabled to protect concurrent edits.'); return; }
    busy = true;
    try {
      await navigator.locks.request('top1000repos-sync', async () => {
        let s = capture(state());
        const gist = await request(cfg, 'GET', `/gists/${cfg.gist}`);
        if (gist.public !== false || !gist.files) throw Error('Only secret (unlisted) Gists are accepted.');
        const merged = {};
        for (const [name, file] of Object.entries(gist.files)) {
          if (!name.startsWith(PREFIX) || !name.endsWith('.json')) continue;
          if (file.truncated || typeof file.content !== 'string') throw Error('Cloud file is truncated; sync stopped without overwriting it.');
          merge(merged, validate(JSON.parse(file.content)));
        }
        s.clock = Math.max(s.clock, ...Object.values(merged).map(e => e.clock));
        // Capture clicks made while the read was in flight after advancing the logical clock.
        s = capture(s);
        merge(merged, s.events);
        if (!config().enabled || config().gist !== cfg.gist || config().token !== cfg.token) throw Error('Settings changed; sync cancelled.');
        // Every browser owns one file. Never replace another browser's file or delete tombstones.
        await request(cfg, 'PATCH', `/gists/${cfg.gist}`, { files: { [`${PREFIX}${s.device}.json`]: { content: JSON.stringify({ version: 1, events: s.events }) } } });
        s = capture(s);
        merge(merged, s.events);
        const ids = Object.entries(merged).filter(([, e]) => e.hidden).map(([id]) => Number(id)).sort((a, b) => a - b);
        const changed = JSON.stringify(ids) !== JSON.stringify(nativeIds());
        s.clock = Math.max(s.clock, ...Object.values(merged).map(e => e.clock));
        s.seen = ids;
        localStorage.setItem(KEY, JSON.stringify(ids));
        localStorage.setItem(STATE, JSON.stringify(s));
        tell('Synced. Hidden and restored repositories are up to date.');
        // The site does not observe storage events; reload before its stale store can overwrite the merge.
        if (changed) location.reload();
      });
    } catch (error) { tell(error instanceof SyntaxError ? 'Invalid saved or cloud JSON; sync stopped.' : error.message); }
    finally { busy = false; }
  }
  function settings() {
    const existing = document.getElementById('top1000-sync-settings');
    if (existing) { existing.showModal(); return; }
    const cfg = config();
    const dialog = document.createElement('dialog');
    dialog.id = 'top1000-sync-settings';
    dialog.style.cssText = 'padding:24px;border:1px solid GrayText;border-radius:12px;max-width:520px;width:90%;color:CanvasText;background:Canvas';
    dialog.innerHTML = '<form method="dialog"><h2>Hidden repository sync</h2><p>Secret Gists are unlisted, not private or encrypted. Anyone with the URL can read your repository IDs and history.</p><p>Use a dedicated GitHub token with Gist write permission. It is stored only in this userscript manager, never in the Gist.</p><label><input type="checkbox" name="enabled"> Enable cloud sync</label><p><label>GitHub token <input type="password" name="token" autocomplete="off"></label></p><p><label>Secret Gist ID <input name="gist" autocomplete="off"></label></p><p role="status" aria-live="polite"></p><button type="button" data-action="save">Save settings</button> <button type="button" data-action="create">Create secret Gist and enable sync</button> <button type="button" data-action="sync">Sync now</button> <button type="button" data-action="reload">Reload page</button> <button>Close</button></form>';
    const form = dialog.querySelector('form');
    form.elements.enabled.checked = cfg.enabled;
    form.elements.token.value = '';
    form.elements.gist.value = cfg.gist;
    status = dialog.querySelector('[role=status]');
    status.textContent = message;
    const save = () => {
      const next = { enabled: form.elements.enabled.checked, token: form.elements.token.value.trim() || config().token, gist: form.elements.gist.value.trim() };
      if (next.enabled && (!next.token || !/^[a-f0-9]{20,64}$/i.test(next.gist))) throw Error('Enter a token and valid Gist ID before enabling sync.');
      GM_setValue('syncConfig', next);
      tell(next.enabled ? 'Cloud sync enabled.' : 'Cloud sync disabled. Local hiding still works.');
    };
    dialog.addEventListener('click', async event => {
      const action = event.target.dataset.action;
      if (!action) return;
      try {
        if (action === 'save') { save(); await sync(); }
        if (action === 'sync') { save(); await sync(); }
        if (action === 'reload') location.reload();
        if (action === 'create') {
          const token = form.elements.token.value.trim();
          if (!token) throw Error('Enter a GitHub token first.');
          if (form.elements.gist.value.trim()) throw Error('Clear the existing Gist ID before creating another Gist.');
          if (!confirm('Create an unlisted, not private, GitHub Gist and upload your hidden repository IDs and restore history?')) return;
          event.target.disabled = true;
          try {
            const gist = await request({ token }, 'POST', '/gists', { public: false, description: 'Top1000Repos hidden repository sync', files: { 'top1000repos-sync.json': { content: '{"version":1}' } } });
            form.elements.gist.value = gist.id;
            form.elements.enabled.checked = true;
            save(); await sync();
          } finally { event.target.disabled = false; }
        }
      } catch (error) { tell(error.message); }
    });
    dialog.addEventListener('close', () => { dialog.remove(); status = null; });
    document.body.append(dialog);
    dialog.showModal();
  }
  function enhance() {
    for (const row of document.querySelectorAll('ol > li')) {
      const link = row.querySelector('a[href^="https://github.com/"]');
      if (!link) continue;
      for (const button of row.querySelectorAll('button')) {
        if (button.textContent.trim() !== '🙈') continue;
        button.textContent = '🙈 Hide repo';
        button.setAttribute('aria-label', `Hide ${link.textContent.trim()}`);
        button.title = 'Restore this repository from the site’s Hidden tab.';
      }
    }
  }
  if (typeof GM_registerMenuCommand === 'function') GM_registerMenuCommand('Settings…', settings);
  let queued = false;
  new MutationObserver(() => {
    if (queued) return;
    queued = true;
    requestAnimationFrame(() => { queued = false; enhance(); });
  }).observe(document.body, { childList: true, subtree: true });
  enhance();
  // Native stores in other tabs do not observe localStorage changes themselves.
  window.addEventListener('storage', event => {
    if (event.key === KEY && event.oldValue !== event.newValue) location.reload();
  });
  setInterval(() => {
    if (!navigator.locks) return;
    navigator.locks.request('top1000repos-sync', () => { try { capture(state()); } catch (error) { tell(error.message); } });
  }, 1000);
  setInterval(sync, 60000);
  sync();
})();
