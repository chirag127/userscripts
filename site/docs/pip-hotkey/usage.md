---
sidebar:
  label: Usage
title: Install and use Picture-in-Picture Hotkey
description: Step-by-step install, the hotkey, the menu entry, target selection, settings and examples for the Picture-in-Picture Hotkey userscript.
---

## Install

1. Install a userscript manager such as Tampermonkey, Violentmonkey or ScriptCat.
2. Open the script file: [pip-hotkey.user.js](https://raw.githubusercontent.com/chirag127/pip-hotkey-userscript/main/pip-hotkey.user.js).
3. Your userscript manager shows an install page. Confirm the install.
4. The script updates itself through its `@updateURL`. You do not need to reinstall for new versions.

You can also find it in the [userscripts catalog](https://chirag127.github.io/userscripts/).

## Use

1. Open any page with a video.
2. Optional: move your mouse over the video you want.
3. Press **Alt+P**. The video opens in a floating Picture-in-Picture window.
4. Press **Alt+P** again to close Picture-in-Picture.

You can also use the menu:

1. Open your userscript manager menu from the browser toolbar.
2. Choose **Toggle Picture-in-Picture**.

## Keyboard shortcuts

| Shortcut | Effect |
| --- | --- |
| Alt+P | Opens Picture-in-Picture on the target video. If something is already in Picture-in-Picture, it exits instead. |

Notes on the shortcut:

- It works with either a lower case or upper case P, so Alt+Shift+P also works.
- It does not fire if Ctrl or Meta is also held.
- It does nothing while focus is in an input, text area, select box or editable content.
- When it fires, the script stops the browser's default action for that key press.

## How the target video is chosen

1. The last video you pointed at with the mouse, if it is still on the page.
2. Otherwise the largest video that is playing.
3. Otherwise the largest video on the page.

"Largest" means the biggest on-screen area (width times height).

## Settings

There are none. The hotkey (Alt+P) and the hint text are fixed in the source code.

## Messages you may see

A small hint appears at the bottom right for 2 seconds:

| Message | Meaning |
| --- | --- |
| `PiP: no video found` | The page has no `<video>` element. |
| `PiP disabled for this video` | The video sets `disablePictureInPicture`, so the script skips it. |
| `PiP: video not ready` | The video has no media data loaded yet. |
| `PiP failed: <error>` | The browser or the site refused the request. The error text comes from the browser. |

## Examples

### Watch a talk while you take notes

1. Open a page with a video and start playing it.
2. Click into another tab or app.
3. Go back and press Alt+P. The playing video moves to a floating window.

### Pick one video on a page with many

1. Point your mouse at the video you want.
2. Press Alt+P. The hovered video opens in Picture-in-Picture, even if a bigger video is playing.

### Close Picture-in-Picture

Press Alt+P again, or choose **Toggle Picture-in-Picture** in the menu.

## Check the script (for developers)

There is no build step and no test suite. A quick syntax check:

```sh
node --check pip-hotkey.user.js
```

Healthy output is empty, with exit code 0.
