// ==UserScript==
// @name         YouTube — Video blocker
// @namespace    https://github.com/chirag127/userscripts
// @version      0.1.0
// @description  Block YouTube videos by channel name, handle or ID, title keyword or regex, and video ID. Hides matches on Home, Search, Subscriptions, the watch sidebar and Shorts shelves.
// @author       chirag127
// @match        https://www.youtube.com/*
// @match        https://m.youtube.com/*
// @run-at       document-start
// @grant        GM_getValue
// @grant        GM_setValue
// @grant        GM_registerMenuCommand
// @grant        GM_addValueChangeListener
// @license      MIT
// @homepageURL  https://github.com/chirag127/userscripts/tree/main/scripts/youtube-video-blocker
// @supportURL   https://github.com/chirag127/userscripts/issues
// @updateURL    https://raw.githubusercontent.com/chirag127/userscripts/main/scripts/youtube-video-blocker/youtube-video-blocker.user.js
// @downloadURL  https://raw.githubusercontent.com/chirag127/userscripts/main/scripts/youtube-video-blocker/youtube-video-blocker.user.js
// ==/UserScript==

(() => {
  'use strict';

  const STORE_KEY = 'ytvb-lists';
  const HIDDEN_ATTR = 'data-ytvb-hidden';
  const MENU_OPEN = 'Video blocker: open settings';
  const LIST_KEYS = ['channels', 'keywords', 'videoIds'];

  // Video cards across Home, Search, Subscriptions, watch sidebar, Shorts shelves and mobile.
  const CARD_SELECTOR = [
    'ytd-rich-item-renderer',
    'ytd-video-renderer',
    'ytd-compact-video-renderer',
    'ytd-grid-video-renderer',
    'ytd-reel-item-renderer',
    'ytd-playlist-video-renderer',
    'yt-lockup-view-model',
    'ytm-shorts-lockup-view-model',
    'ytm-shorts-lockup-view-model-v2',
    'ytm-rich-item-renderer',
    'ytm-video-with-context-renderer',
    'ytm-compact-video-renderer',
  ].join(',');
  const TITLE_SELECTOR = [
    // Attribute form: YouTube repeats these IDs on every card, and id shortcuts can resolve document-wide.
    '[id="video-title"]',
    '[id="video-title-link"]',
    '.yt-lockup-metadata-view-model__title',
    '.yt-lockup-metadata-view-model-wiz__title',
    '.shortsLockupViewModelHostMetadataTitle',
    '.shortsLockupViewModelHostOutsideMetadataTitle',
    'h3',
  ].join(',');
  const VIDEO_LINK_SELECTOR = 'a[href*="watch?v="], a[href*="/shorts/"]';
  const CHANNEL_LINK_SELECTOR =
    'ytd-channel-name a, [id="channel-name"] a, a[href^="/@"], a[href^="/channel/"], a[href*="youtube.com/@"]';

  // Clear Paper palette (repos/own/public/clear-paper/tokens/tokens.json). YouTube pages cannot
  // link clear-paper.css, so the tokens are mirrored once here as CSS variables.
  const TOKENS = `
    --cp-canvas: #FAF7F0; --cp-surface: #F1EBDD; --cp-text: #1A1713; --cp-text-muted: #3D372F;
    --cp-border: #5C5346; --cp-primary: #0A3C8C; --cp-success: #095225; --cp-error: #8A1919;
    --cp-selection: #F5E08C;
    --cp-font: "Atkinson Hyperlegible", "Noto Sans Devanagari", "Noto Sans Oriya", system-ui, sans-serif;`;

  // ---------- Pure matching logic ----------

  function parseLines(text) {
    const out = [];
    for (const raw of String(text ?? '').split(/\r?\n/)) {
      const line = raw.trim();
      // "# note" is a comment; "#hashtag" stays a keyword.
      if (!line || line === '#' || /^#\s/.test(line) || out.includes(line)) continue;
      out.push(line);
    }
    return out;
  }

  function extractVideoId(value) {
    const s = String(value ?? '').trim();
    if (/^[\w-]{11}$/.test(s)) return s;
    const m =
      s.match(/[?&]v=([\w-]{11})(?![\w-])/) ||
      s.match(/(?:\/shorts\/|youtu\.be\/|\/embed\/|\/live\/)([\w-]{11})(?![\w-])/);
    return m ? m[1] : null;
  }

  function safeDecode(s) {
    try {
      return decodeURIComponent(s);
    } catch {
      return s;
    }
  }

  function normalizeChannel(value) {
    const s = String(value ?? '').trim();
    const handle = s.match(/(?:^|\/)(@[^/?#\s]+)/);
    if (handle) return safeDecode(handle[1]).toLowerCase();
    const id = s.match(/\/channel\/([\w-]+)/);
    if (id) return id[1].toLowerCase();
    return s.replace(/\s+/g, ' ').toLowerCase();
  }

  function compileRules(lists = {}) {
    const errors = [];
    const channels = new Set((lists.channels || []).map(normalizeChannel).filter(Boolean));
    const keywords = [];
    for (const entry of lists.keywords || []) {
      const re = String(entry).match(/^\/(.+)\/([a-z]*)$/);
      if (re) {
        try {
          const regex = new RegExp(re[1], re[2].replace(/[gy]/g, ''));
          keywords.push({ entry, test: title => regex.test(title) });
        } catch (error) {
          errors.push({ list: 'keywords', entry, message: error.message });
        }
      } else {
        const needle = String(entry).toLowerCase();
        keywords.push({ entry, test: title => title.toLowerCase().includes(needle) });
      }
    }
    const videoIds = new Set();
    for (const entry of lists.videoIds || []) {
      const id = extractVideoId(entry);
      if (id) videoIds.add(id);
      else errors.push({ list: 'videoIds', entry, message: 'not a video ID or video URL' });
    }
    return { channels, keywords, videoIds, errors };
  }

  function matchVideo(info, rules) {
    if (info.videoId && rules.videoIds.has(info.videoId)) return { type: 'video', value: info.videoId };
    for (const field of [info.channelId, info.channelHandle, info.channelName]) {
      const key = field && normalizeChannel(field);
      if (key && rules.channels.has(key)) return { type: 'channel', value: field };
    }
    if (info.title) {
      for (const keyword of rules.keywords) {
        if (keyword.test(info.title)) return { type: 'keyword', value: keyword.entry };
      }
    }
    return null;
  }

  function sanitizeLists(raw) {
    const lists = {};
    for (const key of LIST_KEYS) {
      const value = raw && Array.isArray(raw[key]) ? raw[key] : [];
      lists[key] = parseLines(value.filter(v => typeof v === 'string').join('\n'));
    }
    return lists;
  }

  function exportLists(lists) {
    return JSON.stringify({ version: 1, app: 'youtube-video-blocker', ...sanitizeLists(lists) }, null, 2);
  }

  function importLists(text, current) {
    let data;
    try {
      data = JSON.parse(text);
    } catch {
      throw new Error('Import is not valid JSON.');
    }
    if (!data || typeof data !== 'object' || Array.isArray(data))
      throw new Error('Import must be a JSON object with channels, keywords and videoIds.');
    const merged = sanitizeLists(current);
    for (const key of LIST_KEYS) {
      if (data[key] === undefined) continue;
      if (!Array.isArray(data[key]) || data[key].some(v => typeof v !== 'string'))
        throw new Error(`"${key}" must be a list of strings.`);
      merged[key] = parseLines([...merged[key], ...data[key]].join('\n'));
    }
    return merged;
  }

  function addChannel(lists, info) {
    const next = sanitizeLists(lists);
    const value = info.channelId || info.channelHandle || info.channelName;
    if (!value) return next;
    const known = new Set(next.channels.map(normalizeChannel));
    if (!known.has(normalizeChannel(value))) next.channels.push(value);
    return next;
  }

  // ---------- Storage (GM first, localStorage fallback) ----------

  const hasGM = () => typeof GM_getValue === 'function' && typeof GM_setValue === 'function';

  function readRaw() {
    if (hasGM()) {
      const value = GM_getValue(STORE_KEY, '');
      if (value) return value;
    }
    try {
      return localStorage.getItem(STORE_KEY) || '';
    } catch {
      return '';
    }
  }

  function loadLists() {
    const raw = readRaw();
    if (!raw) return sanitizeLists({});
    try {
      return sanitizeLists(typeof raw === 'string' ? JSON.parse(raw) : raw);
    } catch {
      return sanitizeLists({});
    }
  }

  let rules = compileRules({});
  let rulesVersion = 0;
  const refreshRules = lists => {
    rules = compileRules(lists);
    rulesVersion++;
  };

  function saveLists(lists) {
    const clean = sanitizeLists(lists);
    const json = JSON.stringify(clean);
    if (hasGM()) GM_setValue(STORE_KEY, json);
    else {
      try {
        localStorage.setItem(STORE_KEY, json);
      } catch (error) {
        throw new Error(`Could not save lists: ${error.message}`);
      }
    }
    refreshRules(clean);
    return clean;
  }

  // ---------- DOM scanning ----------

  function extractInfo(card) {
    const videoLink = card.querySelector(VIDEO_LINK_SELECTOR);
    const titleEl = card.querySelector(TITLE_SELECTOR);
    const channelLink = card.querySelector(CHANNEL_LINK_SELECTOR);
    const href = channelLink?.getAttribute('href') || '';
    const handle = href.match(/(?:^|\/)(@[^/?#\s]+)/);
    const id = href.match(/\/channel\/([\w-]+)/);
    const nameEl = channelLink || card.querySelector('ytd-channel-name [id="text"], [id="channel-name"] [id="text"]');
    return {
      videoId: extractVideoId(videoLink?.getAttribute('href') || ''),
      title: (titleEl?.getAttribute('title') || titleEl?.textContent || '').trim(),
      channelName: (nameEl?.textContent || '').trim(),
      channelHandle: handle ? safeDecode(handle[1]) : '',
      channelId: id ? id[1] : '',
    };
  }

  const seen = new WeakMap();

  function blockButton(card, info) {
    const label = info.channelName || info.channelHandle || info.channelId;
    let button = card.querySelector(':scope > button.ytvb-block-btn');
    if (!label) {
      button?.remove();
      return;
    }
    if (!button) {
      button = card.ownerDocument.createElement('button');
      button.type = 'button';
      button.className = 'ytvb-block-btn';
      button.textContent = 'Block channel';
      button.addEventListener('click', event => {
        event.preventDefault();
        event.stopPropagation();
        saveLists(addChannel(loadLists(), extractInfo(card)));
        scanNow(card.ownerDocument);
      });
      card.append(button);
    }
    button.setAttribute('aria-label', `Block channel ${label}`);
  }

  function scanNow(doc = document) {
    for (const card of doc.querySelectorAll(CARD_SELECTOR)) {
      if (card.parentElement?.closest(CARD_SELECTOR)) continue; // Nested renderer: handled by the outer card.
      const info = extractInfo(card);
      const signature = `${rulesVersion}|${info.videoId}|${info.title}|${info.channelName}|${info.channelHandle}|${info.channelId}`;
      if (seen.get(card) === signature) continue;
      seen.set(card, signature);
      const match = matchVideo(info, rules);
      if (match) card.setAttribute(HIDDEN_ATTR, match.type);
      else card.removeAttribute(HIDDEN_ATTR);
      blockButton(card, info);
    }
  }

  // ---------- Settings panel (opened only from the userscript menu) ----------

  const PANEL_CSS = `
    :host { ${TOKENS} all: initial; position: fixed; inset: 0; z-index: 2147483647; display: block;
      background: var(--cp-canvas); color: var(--cp-text); color-scheme: light; overflow: auto;
      font: 400 medium/1.7 var(--cp-font); }
    * { box-sizing: border-box; animation: none !important; transition: none !important; }
    ::selection { background: var(--cp-selection); color: var(--cp-text); }
    main { max-width: 65ch; margin: 0 auto; padding: 1.5em 1em 3em; font-size: 1.25em; }
    h1 { font-size: 1.6em; line-height: 1.3; margin: 0 0 0.5em; }
    h2 { font-size: 1.25em; margin: 1.5em 0 0.5em; }
    p { margin: 0 0 1em; }
    .hint { color: var(--cp-text-muted); }
    label { display: block; font-weight: 700; margin: 1em 0 0.25em; }
    textarea { display: block; width: 100%; min-height: 7em; padding: 0.5em; font: inherit; color: var(--cp-text);
      background: var(--cp-surface); border: 2px solid var(--cp-border); border-radius: 4px; }
    .row { display: flex; flex-wrap: wrap; gap: 0.75em; margin: 1em 0; }
    button, .file { min-height: 56px; min-width: 48px; padding: 0 1em; font: 700 1em/1.2 var(--cp-font);
      color: var(--cp-text); background: var(--cp-surface); border: 2px solid var(--cp-border); border-radius: 4px; cursor: pointer;
      display: inline-flex; align-items: center; }
    button.primary { color: var(--cp-canvas); background: var(--cp-primary); border-color: var(--cp-primary); }
    .file input { position: absolute; width: 1px; height: 1px; opacity: 0; }
    :focus-visible, .file:focus-within { outline: 3px solid var(--cp-primary); outline-offset: 3px; }
    #ytvb-status { min-height: 1.7em; font-weight: 700; }
    #ytvb-status[data-kind="ok"] { color: var(--cp-success); }
    #ytvb-status[data-kind="error"] { color: var(--cp-error); }
    @media (prefers-reduced-motion: reduce) { * { scroll-behavior: auto !important; } }`;

  const PANEL_HTML = `
    <main role="dialog" aria-modal="true" aria-labelledby="ytvb-title">
      <h1 id="ytvb-title" tabindex="-1">YouTube video blocker</h1>
      <p class="hint">One entry per line. Lines that start with "# " are comments. Press Escape or select Close to return to the page.</p>
      <label for="ytvb-channels">Channels: name, @handle, channel ID or channel URL</label>
      <textarea id="ytvb-channels" spellcheck="false"></textarea>
      <label for="ytvb-keywords">Title keywords, or /regex/flags</label>
      <textarea id="ytvb-keywords" spellcheck="false"></textarea>
      <label for="ytvb-videos">Video IDs or video URLs</label>
      <textarea id="ytvb-videos" spellcheck="false"></textarea>
      <div class="row">
        <button type="button" class="primary" id="ytvb-save">Save lists</button>
        <button type="button" id="ytvb-close">Close</button>
      </div>
      <p id="ytvb-status" role="status" aria-live="polite"></p>
      <h2>Import</h2>
      <p class="hint">Paste exported JSON or choose a file. Entries are merged into the lists above; then select Save lists.</p>
      <label for="ytvb-import-text">JSON to import</label>
      <textarea id="ytvb-import-text" spellcheck="false"></textarea>
      <div class="row">
        <button type="button" id="ytvb-import">Import and merge</button>
        <label class="file" for="ytvb-import-file">Choose file<input type="file" id="ytvb-import-file" accept="application/json,.json"></label>
      </div>
      <h2>Export</h2>
      <label for="ytvb-export-text">Saved lists as JSON</label>
      <textarea id="ytvb-export-text" readonly spellcheck="false"></textarea>
      <div class="row">
        <button type="button" id="ytvb-copy">Copy export</button>
        <button type="button" id="ytvb-download">Download file</button>
      </div>
    </main>`;

  function openPanel() {
    const doc = document;
    if (doc.getElementById('ytvb-panel-host')) return;
    const restore = {
      focus: doc.activeElement,
      x: window.scrollX,
      y: window.scrollY,
      overflow: doc.documentElement.style.overflow,
    };
    const host = doc.createElement('div');
    host.id = 'ytvb-panel-host';
    const root = host.attachShadow({ mode: 'open' });
    root.innerHTML = `<style>${PANEL_CSS}</style>${PANEL_HTML}`;
    (doc.body || doc.documentElement).append(host);
    doc.documentElement.style.overflow = 'hidden';
    const $ = id => root.getElementById(id);
    const status = (text, kind) => {
      $('ytvb-status').textContent = text;
      $('ytvb-status').dataset.kind = kind;
    };
    const fill = lists => {
      $('ytvb-channels').value = lists.channels.join('\n');
      $('ytvb-keywords').value = lists.keywords.join('\n');
      $('ytvb-videos').value = lists.videoIds.join('\n');
    };
    const fromFields = () => ({
      channels: parseLines($('ytvb-channels').value),
      keywords: parseLines($('ytvb-keywords').value),
      videoIds: parseLines($('ytvb-videos').value),
    });
    const refreshExport = () => {
      $('ytvb-export-text').value = exportLists(loadLists());
    };
    const runImport = text => {
      try {
        fill(importLists(text, fromFields()));
        status('Imported into the lists. Select Save lists to apply.', 'ok');
      } catch (error) {
        status(`Error: ${error.message}`, 'error');
      }
    };
    const close = () => {
      host.remove();
      doc.documentElement.style.overflow = restore.overflow;
      if (window.scrollX !== restore.x || window.scrollY !== restore.y) window.scrollTo(restore.x, restore.y);
      if (restore.focus && restore.focus.isConnected && typeof restore.focus.focus === 'function')
        restore.focus.focus();
    };

    fill(loadLists());
    refreshExport();
    $('ytvb-save').addEventListener('click', () => {
      const lists = fromFields();
      const { errors } = compileRules(lists);
      if (errors.length) {
        status(
          `Error: not saved. Fix these entries: ${errors.map(e => `${e.entry} (${e.message})`).join('; ')}`,
          'error',
        );
        return;
      }
      try {
        const saved = saveLists(lists);
        refreshExport();
        scanNow(doc);
        status(
          `Saved. ${saved.channels.length} channels, ${saved.keywords.length} keywords, ${saved.videoIds.length} videos blocked.`,
          'ok',
        );
      } catch (error) {
        status(`Error: ${error.message}`, 'error');
      }
    });
    $('ytvb-import').addEventListener('click', () => runImport($('ytvb-import-text').value));
    $('ytvb-import-file').addEventListener('change', async event => {
      const file = event.target.files?.[0];
      if (!file) return;
      try {
        runImport(await file.text());
      } catch (error) {
        status(`Error: could not read file: ${error.message}`, 'error');
      }
      event.target.value = '';
    });
    $('ytvb-copy').addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText($('ytvb-export-text').value);
        status('Export copied to the clipboard.', 'ok');
      } catch (error) {
        $('ytvb-export-text').select();
        status(`Error: copy failed (${error.message}). The text is selected; press Ctrl+C.`, 'error');
      }
    });
    $('ytvb-download').addEventListener('click', () => {
      const url = URL.createObjectURL(new Blob([$('ytvb-export-text').value], { type: 'application/json' }));
      const link = doc.createElement('a');
      link.href = url;
      link.download = 'youtube-video-blocker.json';
      root.append(link);
      link.click();
      link.remove();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
    });
    $('ytvb-close').addEventListener('click', close);
    root.addEventListener('keydown', event => {
      if (event.key === 'Escape') {
        event.stopPropagation();
        close();
      }
    });
    $('ytvb-title').focus();
  }

  // ---------- Boot ----------

  const PAGE_CSS = `
    [${HIDDEN_ATTR}] { display: none !important; }
    .ytvb-block-btn { ${TOKENS} min-height: 48px; min-width: 48px; margin: 4px 0; padding: 0 12px;
      font: 700 medium/1.2 var(--cp-font); color: var(--cp-text); background: var(--cp-surface);
      border: 2px solid var(--cp-border); border-radius: 4px; cursor: pointer; }
    .ytvb-block-btn:focus-visible { outline: 3px solid var(--cp-primary); outline-offset: 2px; }`;

  function boot() {
    const style = document.createElement('style');
    style.id = 'ytvb-style';
    style.textContent = PAGE_CSS;
    (document.head || document.documentElement).append(style);
    refreshRules(loadLists());

    let timer = 0;
    const schedule = () => {
      if (timer) return;
      timer = setTimeout(() => {
        timer = 0;
        scanNow(document);
      }, 120);
    };
    new MutationObserver(schedule).observe(document.documentElement, {
      childList: true,
      subtree: true,
      attributes: true,
      attributeFilter: ['href', 'title'],
    });
    for (const name of ['yt-navigate-finish', 'yt-page-data-updated'])
      document.addEventListener(name, () => scanNow(document));
    window.addEventListener('popstate', schedule);
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', () => scanNow(document));
    else scanNow(document);

    if (typeof GM_addValueChangeListener === 'function') {
      GM_addValueChangeListener(STORE_KEY, (_key, _old, _value, remote) => {
        if (remote) {
          refreshRules(loadLists());
          scanNow(document);
        }
      });
    }
    if (typeof GM_registerMenuCommand === 'function') GM_registerMenuCommand(MENU_OPEN, openPanel);
  }

  const core = {
    parseLines,
    extractVideoId,
    normalizeChannel,
    compileRules,
    matchVideo,
    exportLists,
    importLists,
    addChannel,
    loadLists,
    saveLists,
    extractInfo,
    scanNow,
    openPanel,
  };
  if (typeof window.__ytvbExport === 'function') window.__ytvbExport(core);
  boot();
})();
