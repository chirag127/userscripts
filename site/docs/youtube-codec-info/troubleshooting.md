---
sidebar:
  label: Troubleshooting
title: Troubleshooting
description: Fixes for common problems with the YouTube Codec Info Overlay userscript, and how to report a bug.
---

## The overlay does not appear

- Wait about 2 seconds after the page loads. The script starts after a 2 second delay.
- Check that the script is installed and enabled in your userscript manager.
- Check the address. The script runs only on `https://www.youtube.com/*` and `https://m.youtube.com/*`.
- The script does not run inside embedded frames (`@noframes`). A YouTube player embedded in another site will not show the overlay.
- Press Alt+C once. If the overlay was not running, this starts it. Make sure focus is not in a text field first.

## The overlay shows "No video element"

The page has no `video` element yet. Open a video page. The overlay updates within 1 second.

## Alt+C does not hide the overlay

This is how version 1.0.0 works. Alt+C removes the box, but the update timer keeps running and rebuilds it within about 1 second. There is no way to keep it hidden except disabling the script in your userscript manager.

Pressing Alt+C again in that 1 second gap starts an extra timer. Reload the page to get back to one timer.

## Alt+C does nothing

- The hotkey is ignored while focus is in an input, text area, select box or editable content. Click on an empty part of the page, then press Alt+C.
- The script reacts only when Alt is held and the key is C (lower or upper case).

## Both codecs show "blocked"

The browser, or another script, reports neither type as supported through MediaSource. The overlay only reports these answers. Check your other YouTube scripts, such as an H.264 forcer, and their settings.

## The video shows static but the overlay looks normal

This is the case the script was made for. In a virtual machine without a GPU, VP9 or AV1 video can decode but fail to render. Check the codec lines:

- If VP9 shows `supported`, YouTube may still be using VP9. Install or enable an H.264 forcer.
- Then check that VP9 shows `blocked` and H.264 shows `supported`.
- Use the `resolution` line to confirm any quality cap, such as 480p, is in effect.

## The error line shows a message

The message is the video element's `error.message`, printed as is. It comes from the browser, not from this script.

## The overlay covers part of the page

The overlay sits at the bottom-left and does not block clicks, so you can click through it. Its position cannot be changed.

## Install the right file

The repository has two identical files. Install `youtube-codec-info.user.js` from the [install link](https://raw.githubusercontent.com/chirag127/youtube-codec-info-userscript/main/youtube-codec-info.user.js). The other file, `youtube-codec-info-userscript.user.js`, is a copy under an old name.

For help setting up a userscript manager, see the [userscript install guide](https://github.com/chirag127/userscript-install-guide).

## Report a bug

Open an issue at [github.com/chirag127/youtube-codec-info-userscript/issues](https://github.com/chirag127/youtube-codec-info-userscript/issues).

Include:

- Your browser and its version.
- Your userscript manager and its version.
- The script version (1.0.0 or later).
- The text shown in the overlay.
- Any other YouTube scripts you run, such as an H.264 forcer or a quality cap.
- Whether you are in a virtual machine.
