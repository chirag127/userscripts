# Userscript install guide

A step-by-step guide to installing and using the userscripts in this collection.

Merged on 2026-12-10 from the former `chirag127/userscript-install-guide` repository (MIT).

## Contents

1. [What is a userscript?](#1-what-is-a-userscript)
2. [Step 1: install a userscript manager](#2-step-1-install-a-userscript-manager)
3. [Step 2: install a script](#3-step-2-install-a-script)
4. [Step 3: check that it runs](#4-step-3-check-that-it-runs)
5. [Updating scripts](#5-updating-scripts)
6. [Troubleshooting](#6-troubleshooting)
7. [Writing your own](#7-writing-your-own)

## 1. What is a userscript?

A userscript is a small JavaScript file that a browser extension runs on chosen websites. It can add buttons, change layouts and automate repeated clicks, without a full extension.

It is a `.user.js` text file with a metadata header:

```javascript
// ==UserScript==
// @name         My Script
// @match        https://www.youtube.com/*
// @version      1.0.0
// @downloadURL  https://example.com/my.user.js
// @updateURL    https://example.com/my.user.js
// ==/UserScript==
```

`@match` decides which sites it runs on. `@updateURL` lets it update itself.

Userscripts run with your logged-in session. Only install scripts whose source you can read or whose author you trust. Check a script's source before you install it. Every script in [the catalog](../README.md#catalog) links to its source repository.

## 2. Step 1: install a userscript manager

You need a manager. Pick one.

### ScriptCat (recommended)

1. Go to [scriptcat.org](https://scriptcat.org/) and follow the install link for your browser (Chrome, Edge, Firefox).
2. Or install it from the Chrome Web Store by searching for "ScriptCat".
3. Pin the extension so you can see its icon.

ScriptCat supports modern APIs and background scripts, installs straight from a `.user.js` URL, and updates automatically from GitHub raw URLs.

### Tampermonkey

1. Go to [tampermonkey.net](https://www.tampermonkey.net/) and pick your browser.
2. Confirm the install prompt and pin the icon.

It is the long-standing standard. Everything in this guide works with it.

### Violentmonkey

1. Go to [violentmonkey.github.io](https://violentmonkey.github.io/) and get it for your browser.
2. It is an open-source, lightweight alternative.

Browser note: on Chrome and Edge, local-file scripts need "Allow access to file URLs" on the extension's details page (`chrome://extensions` or `edge://extensions`). Firefox has no such toggle. It may instead ask you to grant the manager site (host) permissions. Accept that prompt.

## 3. Step 2: install a script

### The easy way (install link)

1. Find the script's install link in [the catalog](../README.md#catalog). It ends in `.user.js`.
2. Click it. Your manager catches the page and shows an Install screen.
3. Read the script's name and permissions, then click Install.

Reload any open tab of the target site.

### The manual way (paste)

If clicking does nothing:

1. Open the `.user.js` URL in your browser, select all and copy.
2. Click your manager's icon, then "Create a new script" (or +).
3. Paste over the template and save.

### The local-file way (developing)

1. Click the manager icon, then "Create a new script".
2. Paste your file contents and save.
3. For live editing, point the manager at a local file path in its settings.

## 4. Step 3: check that it runs

After installing:

1. Reload the target site. Userscripts do not attach to pages that were already open.
2. Look for the script's UI, or its entry in the manager menu.
3. Open DevTools (F12) and the Console. Many scripts log a line when they start; the script's source shows what it prints.
4. The manager's icon shows a badge count of scripts active on the current page.

If nothing happens, see [Troubleshooting](#6-troubleshooting).

## 5. Updating scripts

Scripts installed from a GitHub raw URL update themselves, because they declare:

```text
// @updateURL   https://raw.githubusercontent.com/<user>/<repo>/main/<name>.user.js
// @downloadURL https://raw.githubusercontent.com/<user>/<repo>/main/<name>.user.js
```

- ScriptCat: checks automatically. Force a check from the extension menu with "Check updates".
- Tampermonkey: Dashboard, Installed userscripts, "Check for userscript updates".
- Violentmonkey: Dashboard, "Check updates".

To update by hand, click the install link again. The manager replaces the old copy.

GitHub's raw CDN caches files for a few minutes. If a new version was just published and the manager says "no update", wait and try again.

Review what changed (the script's changelog or commit history) before updating, especially for scripts that act on your data.

## 6. Troubleshooting

### The script's button or menu entry does not appear

| Check | Fix |
| --- | --- |
| Did you reload the page? | Userscripts attach on load. Press F5. |
| Is the script enabled? | In the manager, the script's toggle must be on. |
| Does `@match` cover this URL? | Check the script header. `/watch` pages need `youtube.com/*`. |
| Is another script throwing? | Check the DevTools Console. A red error can stop later scripts. |
| Is the manager allowed on this site? | Some managers default to "ask". Allow the domain. |

### Console shows "Cannot redefine property"

Another extension changes the site's globals, often ad-block scriptlets. Turn off the conflicting extension on that site and reload.

### Console shows a `TrustedHTML` error

A userscript writes to the DOM in a way the page's Trusted Types policy blocks. Turn scripts off one at a time to find it.

### The page freezes ("Page Unresponsive")

A debugging session can leave a modal dialog open. Close the tab and open a new one.

### Updates never arrive

1. Open the `@updateURL` in a tab. You should see JavaScript.
2. Check the manager's update interval setting.
3. Reinstall by clicking the install link once.

### Two copies of the same script

You installed it in two managers, or twice in one. Delete the duplicate, or its actions run twice.

## 7. Writing your own

A minimal, working template:

```javascript
// ==UserScript==
// @name         Hello YouTube
// @namespace    https://example.com
// @version      1.0.0
// @description  Logs the current video ID
// @match        https://www.youtube.com/*
// @grant        none
// @run-at       document-idle
// ==/UserScript==

(function () {
  "use strict";
  const m = /[?&]v=([A-Za-z0-9_-]{11})/.exec(location.href);
  if (m) console.log("Video ID:", m[1]);
})();
```

Guidelines for single-page apps such as YouTube:

1. Wait for the DOM. Use `@run-at document-idle`, then check that `document.body` exists.
2. Guard against double injection with `document.documentElement.dataset`. A `window` flag does not work across isolated worlds.
3. Watch for navigation. YouTube swaps content without reloading, so use a `MutationObserver`.
4. Do not hijack typing. If you listen for keys, ignore `<input>`, `<textarea>` and `contenteditable`.
5. Prefer the UI over private APIs. Clicking real buttons survives redesigns better than `/youtubei/v1/*` calls.
6. Throttle batch actions. Run steps one after another, about 500 ms apart, instead of a parallel burst.
7. Do not obfuscate. Readable code is why people trust a script.

To add a script to this collection, see [Contributing](../README.md#contributing).
