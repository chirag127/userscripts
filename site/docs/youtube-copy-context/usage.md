---
sidebar:
  label: Usage
title: "YouTube Copy Context: usage"
description: "How to install YouTube Copy Context, copy a markdown link, and change or reset the shortcut."
---

## Install

1. Install a userscript manager in your browser.
   Tampermonkey, Violentmonkey, ScriptCat and Userscripts (Safari) are supported.
2. Open the script file:
   [youtube-copy-context.user.js](https://raw.githubusercontent.com/chirag127/youtube-copy-context-userscript/main/youtube-copy-context.user.js).
3. Your manager shows an install page. Confirm the install.
4. You can also install from the catalog at
   [chirag127.github.io/userscripts](https://chirag127.github.io/userscripts/).

The script asks the manager for these permissions:

| Permission | Why |
| --- | --- |
| `@match https://www.youtube.com/watch*` | Run on desktop watch pages. |
| `@match https://m.youtube.com/watch*` | Run on mobile watch pages. |
| `GM_setClipboard` | Copy the link to the clipboard. |
| `GM_getValue` | Load your saved shortcut. |
| `GM_setValue` | Save a changed or reset shortcut. |
| `GM_registerMenuCommand` | Add the two menu commands. |

## Updates

The script's update and download address is the raw file on GitHub.
Your manager checks that address for new versions, based on its own update settings.

## Copy a link

1. Open a YouTube video. The address must contain `youtube.com/watch`.
2. Play or seek to the moment you want.
3. Click on the page so that no text field has focus.
4. Press **Ctrl+Shift+Y**. On macOS you can press **Cmd+Shift+Y**.
5. A message "Copied markdown link" shows at the bottom for 1.5 seconds.
6. Paste the link where you need it.

Example result:

```
[Video title — Channel name](https://www.youtube.com/watch?v=VIDEO_ID&t=125)
```

On the mobile site the link starts with `https://m.youtube.com`,
because the script uses the address of the page you are on.

## Keyboard shortcuts

| Shortcut | Action |
| --- | --- |
| Ctrl+Shift+Y (default) | Copy the markdown link. |
| Cmd+Shift+Y on macOS | Same as Ctrl+Shift+Y. |

The shortcut does nothing while focus is in an input, a text area or an editable field.
Examples are the search box and the comment box.

When the shortcut fires, the script stops the key press from reaching YouTube.
A YouTube hotkey on the same keys will not run.

## Change the shortcut

1. Open your userscript manager's menu while on a watch page.
2. Choose **Set copy shortcut (default Ctrl+Shift+Y)**.
3. A box asks for the new shortcut and shows the current one.
4. Type modifiers and a key joined with `+`.
   Examples: `ctrl+shift+y`, `alt+c`, `ctrl+m`.
5. Press OK. A message confirms the new shortcut, for example "Shortcut set to: Alt+C".

Rules for the shortcut:

- The last part must be one letter (a to z) or one digit (0 to 9).
- Accepted modifiers are `ctrl` (or `control`), `shift` and `alt`.
- Upper and lower case do not matter. Spaces around the parts are ignored.
- Any other modifier word, such as `cmd` or `meta`, is ignored.
  Use `ctrl` instead; it also matches Cmd on macOS.
- A key with no modifiers, such as `y`, is accepted.
  The shortcut then fires on that key alone.
- If the last part is not a single letter or digit, an alert says
  "Invalid key" and the shortcut does not change.
- If you press Cancel, nothing changes.

The new shortcut works at once in the tab where you set it.
Other open YouTube tabs keep the old shortcut until you reload them.

## Reset the shortcut

1. Open your userscript manager's menu.
2. Choose **Reset shortcut to Ctrl+Shift+Y**.
3. An alert says "Reset: Ctrl+Shift+Y".

## Settings

| Setting | Where it is stored | Default | Effect |
| --- | --- | --- | --- |
| Copy shortcut | Manager storage key `yt-copy-context-combo` | Ctrl+Shift+Y | The key and the Ctrl, Shift and Alt flags that trigger the copy. |

If the stored value is missing or not valid, the script uses the default.
The setting stays until you change it, reset it or remove the script.

## Check the script locally

There is no build. To check the syntax:

```sh
node --check youtube-copy-context.user.js
```

A healthy check prints nothing and exits with code 0.
