---
sidebar:
  label: Troubleshooting
title: Video Speed Controller troubleshooting
description: Fixes for common problems with the Video Speed Controller userscript, and how to report a bug.
---

## The keys do nothing

- Check that the script is installed and turned on in your userscript manager.
- Click on an empty part of the page so no text field has focus. The script ignores keys while you type.
- Do not hold Ctrl, Alt or Meta. The script ignores those key presses.
- Check that the page has an HTML5 `<video>` or `<audio>` element. With no media, the keys do nothing.
- If you changed a key binding, check that the stored value is lowercase. Reload the page after the change.

## The wrong video changes speed

The script acts on the last media element you moved the mouse over, for as long as it stays on the page. Move the mouse over the video you want, then press the key.

## A video starts at the wrong speed

The script saves your last speed and applies it to new media on every site. Press R to reset to 1x. A saved speed of 1x is not applied.

## The site keeps changing the speed back, or the script keeps changing it

While the saved speed is not 1x, the script sets that speed again on page media each time the page changes. Press R to set it back to 1x if you want the site's player to control speed.

## The badge does not show

- Open your userscript manager menu and check the "Overlay badge" command. Turn it on if it is off.
- The badge is drawn inside the video's parent element, in its top-left corner.
- The script watches the page and adds a badge to new media as it appears.

## The menu label shows the wrong state

The "Overlay badge: ON" or "OFF" label is set when the page loads. After a toggle, it updates only when you reload the page. The toggle itself works at once.

## The page layout shifts a little

To place the badge, the script sets the video's parent element to `position: relative` if it was `static`. On some pages this can change the layout. Turn off the badge with the menu command if this happens.

## A site's own shortcut stopped working

The script catches S, D, R, Z and X before the page sees them. Change the matching key binding (`k_slower`, `k_faster`, `k_reset`, `k_rewind` or `k_advance`) to another key, then reload the page.

## Clicking the badge goes to 1x

The badge cycles only 1x, 1.5x, 2x and 2.5x. From any other speed, a click sets 1x. Use S and D for other speeds.

## Browser and manager notes

- The README names Tampermonkey, Violentmonkey and ScriptCat as managers to install it with.
- It needs the `GM_getValue`, `GM_setValue` and `GM_registerMenuCommand` grants. Without the menu grant, the overlay toggle is missing.
- The script finds media with a normal page search. Media inside a shadow root is not found by that search.

## Report a bug

Open an issue at [github.com/chirag127/video-speed-controller-userscript/issues](https://github.com/chirag127/video-speed-controller-userscript/issues).

Include:

- Your browser and its version.
- Your userscript manager and its version.
- The script version (shown in your manager; the current file is 0.1.0).
- The page address where the problem happens.
- The steps you took, what you expected and what happened.
