// ==UserScript==
// @name         YT Playlist Decay
// @namespace    https://github.com/chirag127
// @version      1.0.2
// @description  Scores each playlist row for how likely you are to ever watch it — deep in the list, long, on a big playlist — and ranks the worst offenders. Read-only.
// @author       chirag127
// @license      MIT
// @match        https://www.youtube.com/*
// @require      https://raw.githubusercontent.com/chirag127/userscripts/main/lib/yt-core/yt-core-lib-1.4.0.js
// @downloadURL  https://raw.githubusercontent.com/chirag127/userscripts/main/scripts/yt-playlist-decay/yt-playlist-decay.user.js
// @updateURL  https://raw.githubusercontent.com/chirag127/userscripts/main/scripts/yt-playlist-decay/yt-playlist-decay.user.js
// @grant        GM_getValue
// @grant        GM_setValue
// @grant        GM_deleteValue
// @grant        GM_registerMenuCommand
// @grant        GM_xmlhttpRequest
// @connect      *
// @noframes
// @run-at       document-idle
// @homepageURL  https://github.com/chirag127/userscripts/tree/main/scripts/yt-playlist-decay
// @supportURL  https://github.com/chirag127/userscripts/issues
// ==/UserScript==

/*
 * Read-only. This script never calls a write endpoint, never reorders and never removes
 * anything — it only ranks the rows already on the page.
 *
 * ONE menu entry: `Settings…` opens the shared settings popup.
 *
 * The score answers one question: "will I ever actually watch this?" A high score means
 * it sits deep in the list, it is long, the playlist is big, and you have not started it —
 * so it is the first candidate to drop. Every weight is stated in one line in the panel.
 */

(function () {
  'use strict';

  if (typeof Ytk === 'undefined') { console.error('[yt-playlist-decay] core did not load'); return; }
  if (!Ytk.featureOn('decay', true)) return;
  if (!onPlaylistSurface()) return;

  const ROW_SEL = 'yt-lockup-view-model, ytd-playlist-video-renderer, ytd-playlist-panel-video-renderer';
  const WATCHED_SEL = 'yt-thumbnail-overlay-progress-bar-view-model, ytd-thumbnail-overlay-resume-playback-renderer';
  const TITLE_SEL = 'yt-lockup-metadata-view-model h3 a, yt-lockup-metadata-view-model h3, a#video-title, #video-title';
  const DURATION_RE = /^\d{1,2}:\d{2}(?::\d{2})?$/;
  const ID_RE = /[?&]v=([A-Za-z0-9_-]{11})/;
  const BODY_ROWS = 300;

  function onPlaylistSurface() {
    if (location.pathname === '/playlist') return true;
    if (new URLSearchParams(location.search).get('list')) return true;
    return !!document.querySelector('ytd-playlist-panel-renderer');
  }

  function raw() { return Ytk.storeGet('settings', {}) || {}; }

  /** Numbers live in the raw settings blob; 0 must stay 0, so never use `||`. */
  function num(key, dflt) {
    const value = parseInt(raw()[key], 10);
    return isNaN(value) ? dflt : value;
  }

  function rowRoot() {
    return location.pathname === '/playlist'
      ? document.querySelector('ytd-playlist-video-list-renderer') || document.querySelector('ytd-browse[page-subtype="playlist"]')
      : document.querySelector('ytd-playlist-panel-renderer');
  }

  function durationOf(node, vm) {
    if (vm && vm.duration) return vm.duration;
    if (node.data) {
      const texts = Ytk.deepTexts(node.data, [], 0);
      for (let i = 0; i < texts.length; i++) {
        if (DURATION_RE.test(texts[i])) return texts[i];
      }
    }
    const badge = node.querySelector('#time-status #text, ytd-thumbnail-overlay-time-status-renderer #text');
    if (badge) {
      const text = (badge.textContent || '').trim();
      if (DURATION_RE.test(text)) return text;
    }
    const anchors = node.querySelectorAll('a');
    for (let i = 0; i < anchors.length; i++) {
      const text = (anchors[i].textContent || '').trim();
      if (DURATION_RE.test(text)) return text;
    }
    return '';
  }

  function rowInfo(node, index) {
    var base = Ytk.readRowNode(node);
    if (!base || !base.id) return { id: '', index: index, title: '', duration: '', watched: false };
    return { id: base.id, index: index, title: base.title, duration: base.duration, watched: base.watched };
  }

  function readRows() {
    const root = rowRoot();
    if (!root) return [];
    return Array.from(root.querySelectorAll(ROW_SEL)).map(rowInfo).filter(function (row) { return row.id; });
  }

  /**
   * 10 base + up to 45 for depth + up to 30 for length + up to 15 for playlist size,
   * minus 40 when YouTube already shows watching progress on the row.
   */
  function scoreRows(rows) {
    const total = rows.length || 1;
    const longSeconds = Math.max(300, num('decayLongMinutes', 60) * 60);
    return rows.map(function (row) {
      const depth = total > 1 ? row.index / (total - 1) : 0;
      const seconds = Ytk.parseDuration(row.duration);
      const length = seconds ? Math.min(1.5, seconds / longSeconds) : 0.15;
      const size = Math.min(1, total / 200);
      let score = 10 + 45 * depth + 30 * length + 15 * size;
      if (row.watched) score -= 40;
      return Object.assign({}, row, {
        seconds: seconds,
        score: Math.max(0, Math.min(100, Math.round(score)))
      });
    });
  }

  function colour(score) {
    if (score >= 70) return '#ff8a80';
    if (score >= 55) return '#ffa657';
    return '#7ee787';
  }

  function decay() {
    if (!onPlaylistSurface()) { Ytk.toast('Open a playlist first'); return; }
    const rows = readRows();
    if (!rows.length) { Ytk.toast('No playlist rows loaded yet'); return; }

    const minScore = Math.max(0, Math.min(100, num('decayMinScore', 40)));
    const maxRows = Math.max(1, Math.min(BODY_ROWS, num('decayMaxRows', 80)));
    const scored = scoreRows(rows);
    const ranked = scored
      .filter(function (row) { return row.score >= minScore; })
      .sort(function (a, b) { return b.score - a.score || a.index - b.index; })
      .slice(0, maxRows);
    const selectedSeconds = ranked.reduce(function (sum, row) { return sum + row.seconds; }, 0);

    Ytk.panel('Playlist decay', function (body) {
      Ytk.kv(body, 'Rows loaded', rows.length);
      Ytk.kv(body, 'Rows scoring ' + minScore + ' or more', ranked.length);
      Ytk.kv(body, 'Watch time in that selection', fmtDuration(selectedSeconds));
      Ytk.note(body, 'The score rises with depth in the list, video length and playlist size, and falls once YouTube shows watching progress. A high score is a candidate to drop, not a verdict.');

      if (!ranked.length) {
        Ytk.note(body, 'Nothing reached the threshold. Lower the minimum score in Settings… to see more rows.', 'ytk2-warn');
        return;
      }

      body.appendChild(Ytk.h('div', { style: 'height:6px' }));
      ranked.forEach(function (row, position) {
        body.appendChild(Ytk.h('div', { class: 'ytk2-row' },
          Ytk.h('span', { text: String(position + 1), style: 'flex:0 0 24px;color:#8f8f8f;font-variant-numeric:tabular-nums' }),
          Ytk.h('span', { class: 'grow', text: row.title || row.id }),
          Ytk.h('span', { text: row.duration || '—', style: 'flex:0 0 auto;color:#9a9a9a;font-variant-numeric:tabular-nums' }),
          Ytk.h('span', { text: String(row.score), style: 'flex:0 0 34px;text-align:right;font-variant-numeric:tabular-nums;color:' + colour(row.score) })
        ));
      });

      if (scored.length - ranked.length > 0) {
        Ytk.note(body, (scored.length - ranked.length) + ' row(s) are below the threshold or past the row limit.');
      }
      if (scored.some(function (row) { return !row.seconds; })) {
        Ytk.note(body, 'Rows without a readable duration score as if they were short, so they rank lower than they may deserve.', 'ytk2-warn');
      }
      Ytk.note(body, 'Loaded rows only. Scroll the playlist to load more and run this again.');
    });
  }

  function fmtDuration(seconds) {
    const total = Math.max(0, Math.round(seconds));
    const hours = Math.floor(total / 3600);
    const minutes = Math.floor((total % 3600) / 60);
    if (hours) return hours + ' h ' + minutes + ' min';
    return minutes + ' min';
  }

  // ---------------------------------------------------------------- settings

  function settingsPopup() {
    const before = raw();
    Ytk.openSettings({
      title: 'YT Playlist Decay',
      subtitle: 'How the ranking is calculated. Nothing here changes the playlist.',
      sectionTitle: 'Scoring',
      fields: [
        {
          key: 'decayMinScore',
          label: 'Lowest score to list',
          type: 'number',
          def: num('decayMinScore', 40),
          hint: '0–100. Lower it to see rows that are only mildly suspicious.'
        },
        {
          key: 'decayMaxRows',
          label: 'Rows to show',
          type: 'number',
          def: num('decayMaxRows', 80),
          hint: '1–300, highest score first.'
        },
        {
          key: 'decayLongMinutes',
          label: 'A long video is this many minutes',
          type: 'number',
          def: num('decayLongMinutes', 60),
          hint: 'Length stops adding score at one and a half times this.'
        }
      ],
      actions: [{ label: 'Rank this playlist now', run: decay }],
      // Core 1.3.0 rebuilds ytk.settings from its own defaults on save, so merge back.
      onSave: function (next) { Ytk.storeSet('settings', Object.assign({}, before, next)); }
    });
  }

  GM_registerMenuCommand('Settings…', settingsPopup);

  Ytk.mountToolbar([{ label: 'Decay', run: decay }]);
})();
