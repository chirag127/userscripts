---
sidebar:
  label: Troubleshooting
title: Picture-in-Picture Hotkey troubleshooting
description: Fixes for common problems with the Picture-in-Picture Hotkey userscript and how to report a bug.
---

## Nothing happens when I press Alt+P

- Check that the script is installed and enabled in your userscript manager.
- Check that focus is not in a text field, select box or editable area. The script ignores the hotkey there. Click on the page outside the field.
- Do not hold Ctrl or Meta with Alt+P. The hotkey does not fire then.
- Wait for the page to finish loading. The script starts at `document-idle`.
- Try the menu entry "Toggle Picture-in-Picture" instead. If the menu works, the problem is the key press.

## "PiP: no video found"

The page has no `<video>` element. Some players are not built on `<video>`, and the script cannot use them.

## "PiP disabled for this video"

The video sets `disablePictureInPicture`. The site does not allow Picture-in-Picture for it. The script will not override this.

## "PiP: video not ready"

The video has no media data loaded yet. Start playing the video, wait a moment, and press Alt+P again.

## "PiP failed: ..."

The browser or the site refused the request. The rest of the message is the browser's error. Some sites block Picture-in-Picture. Some require a user gesture; the Alt+P key press counts as one. Try again with Alt+P on the page.

## The wrong video opens

The script prefers the last video you pointed at, and it keeps that choice until the video leaves the page. Point at the video you want, then press Alt+P.

If you never pointed at a video, it picks the largest playing video. Play the one you want, or point at it.

## Alt+P opened PiP, but pressing it on another video closes PiP

That is expected. If anything is already in Picture-in-Picture, the toggle exits it first. Press Alt+P once more to open the new target.

## Alt+P no longer does what the browser normally does

When the script handles Alt+P, it calls `preventDefault()`, which blocks the browser's default action for that key press. It does not stop the event from reaching the page's own handlers. There is no setting to change the hotkey. Disable the script on that site in your userscript manager if you need the default Alt+P action.

## Browser notes

- The script uses the standard `requestPictureInPicture()` and `exitPictureInPicture()` browser API. Your browser must support it.
- It is meant for Tampermonkey, Violentmonkey or ScriptCat.

## Report a bug

Open an issue at [github.com/chirag127/pip-hotkey-userscript/issues](https://github.com/chirag127/pip-hotkey-userscript/issues).

Include:

- The browser and its version.
- The userscript manager and its version.
- The page URL where it failed.
- The hint message you saw, if any.
- What you expected and what happened.
