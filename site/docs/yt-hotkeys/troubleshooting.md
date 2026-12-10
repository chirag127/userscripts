---
sidebar:
  label: Troubleshooting
title: YT Hotkeys troubleshooting
description: Fixes for common problems with the YT Hotkeys userscript, browser notes and how to report a bug.
---

## Nothing happens when I press a key

- Check that the script is installed and enabled in your userscript manager.
- Click on the page outside any text box. By default the keys do nothing in inputs, text areas, select boxes, editable areas and comment boxes.
- Wait for the page to finish loading. The script starts at `document-idle`.
- Check that the button exists. Like and Dislike need YouTube's reaction buttons. Next and Previous need the player's next and previous buttons. If a button is missing, the key passes through.
- Turn on **Show a small toast when a shortcut fires**. If you see "not available" after the action name, the script found the key but not the button.
- Check that the video is not inside an embedded frame. The script does not run in frames.

## Actions run twice

An older shortcut script is still enabled. Disable these if you have them: `youtube-reaction-shortcuts`, `youtube-nav-shortcuts`, `youtube-dislike-shortcut`, `youtube-next-video-shortcut`, `youtube-prev-video-shortcut`, `youtube-like-and-next-shortcut` and `youtube-dislike-and-next-shortcut`.

## A key does something different from what I expect

YouTube has its own shortcuts: j, k, l, f, m, c, t, i, digits, arrows, space, Shift+N and Shift+P. If your binding uses one of these, YouTube may act on it when the script's action cannot run. Pick a combo YouTube does not use.

## Holding A or D does nothing after the first press

That is expected. Like and Dislike do not repeat when held, so they cannot toggle back and forth.

## Rebinding or the legacy preset has no effect

This is a known issue in version 3.2.0 with core 1.2.0. The core's settings reader returns only the settings the core knows by default. It knows `hotkeyFeedback`, but not the key bindings (`hkLike`, `hkDislike`, `hkNext`, `hkPrev`, `hkLikeNext`, `hkDislikeNext`) or `hotkeyBlockTyping`, `hotkeyRepeatSeek` and `hotkeys`. Your choices are saved, but the script reads the defaults back.

What this means in practice:

- The shortcuts stay on the defaults: A, D, N, P, Shift+A and Shift+D.
- The Settings popup shows the default keys again after a reload.
- Typing protection stays on.
- Next and Previous always repeat when held.
- The **Enable these shortcuts** toggle does not turn the shortcuts off. To stop them, disable the script in your userscript manager.
- The feedback toast toggle does work.

Watch the repository for a fix, or report it if you need it sooner.

## "The shared core is out of date"

You see an alert like "The shared core is out of date (v...). Reinstall this script so its @require is re-fetched." Your manager has an old copy of `yt-core-lib`. Reinstall YT Hotkeys from the install link so the manager fetches the core again.

## The script does not load at all

Open the browser console on a YouTube page. If you see "[hotkeys] yt-core-lib did not load — @require failed.", the manager could not load the shared core. Check your network, then reinstall the script. The core comes from `raw.githubusercontent.com`.

## The Settings popup does not open from the URL

The `#ytk-settings` link is checked once, when the page loads. Add `#ytk-settings` to the URL and reload the page. Or use **YT Hotkeys → Settings…** in your manager menu.

## The page reloaded after I clicked Save or Reset

That is expected. Both buttons reload the page so the new settings apply.

## Settings are different on another device

Settings sync only if you turned on sync in your userscript manager. Otherwise each browser keeps its own settings.

## Browser and manager notes

- The script was built for ScriptCat, Tampermonkey and Violentmonkey.
- It needs these manager features: `GM_getValue`, `GM_setValue`, `GM_deleteValue`, `GM_registerMenuCommand` and `GM_xmlhttpRequest`. Without `GM_registerMenuCommand`, the menu entry does not appear. Use the `#ytk-settings` link instead.
- The shortcuts use the browser's key names. Keyboard layouts can change which key name a press gives, especially with Shift.

## Report a bug

Open an issue at [github.com/chirag127/yt-hotkeys-userscript/issues](https://github.com/chirag127/yt-hotkeys-userscript/issues).

Include:

- The browser and its version.
- The userscript manager and its version.
- Desktop or mobile YouTube, and the page URL.
- The key you pressed and the action you expected.
- Any toast text or console message you saw.
