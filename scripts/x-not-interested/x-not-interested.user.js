// ==UserScript==
// @name         X — Not interested quick button
// @namespace    https://github.com/chirag127/userscripts
// @version      1.0.0
// @description  Add a one-click Not interested button beside each post's More menu on X.
// @author       chirag127
// @license      MIT
// @match        https://x.com/*
// @match        https://www.x.com/*
// @match        https://twitter.com/*
// @match        https://www.twitter.com/*
// @grant        none
// @noframes
// @run-at       document-end
// @homepageURL  https://github.com/chirag127/userscripts/tree/main/scripts/x-not-interested
// @supportURL   https://github.com/chirag127/userscripts/issues
// @updateURL    https://raw.githubusercontent.com/chirag127/userscripts/main/scripts/x-not-interested/x-not-interested.user.js
// @downloadURL  https://raw.githubusercontent.com/chirag127/userscripts/main/scripts/x-not-interested/x-not-interested.user.js
// ==/UserScript==

(() => {
  'use strict';
  if (document.getElementById('xni-style')) return;
  const label = 'Not interested in this post';
  const style = document.createElement('style');
  style.id = 'xni-style';
  style.textContent = `
    .xni-button { display:inline-flex; align-items:center; justify-content:center; gap:6px;
      flex-shrink:0; min-width:34px; min-height:34px; margin-inline-end:4px; padding:5px 9px;
      border:1px solid currentColor; border-radius:999px; background:transparent; color:inherit;
      font:600 12px/1.2 system-ui,sans-serif; cursor:pointer; }
    .xni-button:hover { background:color-mix(in srgb,currentColor 12%,transparent); }
    .xni-button:focus-visible { outline:2px solid currentColor; outline-offset:2px; }
    .xni-button[aria-busy=true] { opacity:.65; cursor:progress; }
    .xni-button svg { width:18px; height:18px; flex-shrink:0; }
    .xni-status { position:fixed; bottom:24px; left:50%; transform:translateX(-50%);
      max-width:calc(100vw - 32px); box-sizing:border-box; padding:12px 18px; border-radius:8px;
      background:#0f1419; color:#fff; font:14px/1.4 system-ui,sans-serif;
      box-shadow:0 4px 16px #0004; z-index:2147483647; }
    .xni-status:empty { display:none; }
    @media (max-width:700px) { .xni-button span { display:none; } .xni-button { padding:5px; } }
  `;
  document.head.append(style);
  const status = document.createElement('div');
  status.className = 'xni-status';
  status.setAttribute('role', 'status');
  status.setAttribute('aria-live', 'polite');
  document.body.append(status);
  let noticeTimer;
  let active = false;
  const tell = (message) => {
    clearTimeout(noticeTimer);
    status.textContent = message;
    noticeTimer = setTimeout(() => { status.textContent = ''; }, 5000);
  };
  const visible = (element) => element.getClientRects().length > 0 &&
    getComputedStyle(element).visibility !== 'hidden';

  function act(post, caret, button) {
    // X renders menus in a portal. Refuse an existing menu to avoid acting on another post.
    if (active) return;
    if (Array.from(document.querySelectorAll('[role="menu"]')).some(visible)) {
      tell('Close the open menu, then try Not interested again.');
      return;
    }
    active = true;
    button.setAttribute('aria-busy', 'true');
    const url = location.href;
    let finished = false;
    let timer;
    const observer = new MutationObserver(check);
    function finish(message) {
      if (finished) return;
      finished = true;
      observer.disconnect();
      clearTimeout(timer);
      document.removeEventListener('pointerdown', cancel, true);
      document.removeEventListener('keydown', cancel, true);
      active = false;
      button.removeAttribute('aria-busy');
      if (message) tell(message);
    }
    function cancel() { finish(); }
    function check() {
      if (finished) return;
      if (!post.isConnected || !caret.isConnected || location.href !== url) {
        finish();
        return;
      }
      // Require the initiating caret to own the open state before touching the portal.
      if (caret.getAttribute('aria-expanded') !== 'true') return;
      const menus = Array.from(document.querySelectorAll('[role="menu"]')).filter(visible);
      if (menus.length !== 1) return;
      const items = Array.from(menus[0].querySelectorAll('[role="menuitem"]')).filter(visible);
      const item = items.find((node) => node.textContent.trim().replace(/\s+/g, ' ') === label);
      if (!item || item.getAttribute('aria-disabled') === 'true') return;
      finish();
      item.click();
    }
    document.addEventListener('pointerdown', cancel, true);
    document.addEventListener('keydown', cancel, true);
    observer.observe(document.body, { childList:true, subtree:true, attributes:true });
    timer = setTimeout(() => finish('Not interested is unavailable for this post or language. Use the More menu.'), 2000);
    caret.click();
    check();
  }

  function scan(root) {
    if (!(root instanceof Element)) return;
    const carets = Array.from(root.querySelectorAll('[data-testid="caret"]'));
    if (root.matches('[data-testid="caret"]')) carets.push(root);
    for (const caret of carets) {
      const post = caret.closest('[data-testid="tweet"]');
      const parent = caret.parentElement;
      if (!post || !parent || parent.querySelector('.xni-button')) continue;
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'xni-button';
      button.title = label;
      button.setAttribute('aria-label', label);
      button.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M8 16c1-3 7-3 8 0"/><path d="M8 8v2m8-2v2"/></svg><span>Not interested</span>';
      button.addEventListener('click', (event) => {
        event.preventDefault();
        event.stopPropagation();
        act(post, caret, button);
      });
      parent.insertBefore(button, caret);
    }
  }
  scan(document.body);
  new MutationObserver((records) => {
    for (const record of records) for (const node of record.addedNodes) scan(node);
  }).observe(document.body, { childList:true, subtree:true });
})();
