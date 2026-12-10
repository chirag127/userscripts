---
sidebar:
  label: FAQ
title: Picture-in-Picture Hotkey FAQ
description: Common questions about the Picture-in-Picture Hotkey userscript, answered from its source code.
---

## Which sites does it work on?

All of them. The script matches every page (`*://*/*`). It works on any page with a `<video>` element, unless the site or video blocks Picture-in-Picture.

## How do I start Picture-in-Picture?

Press Alt+P. Or open your userscript manager menu and choose "Toggle Picture-in-Picture".

## How do I stop Picture-in-Picture?

Press Alt+P again, or use the same menu entry. If anything on the page is in Picture-in-Picture, the script exits it.

## Which video does it pick when a page has several?

It picks the video you last pointed at with the mouse, if it is still on the page. Otherwise it picks the largest playing video. Otherwise it picks the largest video on the page.

## I pointed at a video earlier. Why does it still pick that one?

The script remembers the last hovered video and does not forget it when the pointer moves away. That video stays the target until it is removed from the page. Point at a different video to change the target.

## Can I change the hotkey?

No. The hotkey (Alt+P) is fixed in the source. There are no settings.

## Why does Alt+P do nothing while I type?

The script ignores the hotkey when focus is in an input, text area, select box or editable content. This stops it from interfering with typing. Click outside the field and try again.

## Does Alt+P still reach the page?

When the script acts on Alt+P, it calls `preventDefault()` on the key press. That stops the browser's default action for it. The script listens in the capture phase but does not stop the event, so the page's own key handlers still receive it.

## Why does it say "PiP disabled for this video"?

The video sets the `disablePictureInPicture` attribute. The script respects that and skips the video.

## Does it collect or send any data?

No. It makes no network requests and stores nothing. The only state is an in-memory reference to the last hovered video, which ends when the page closes or reloads. Your userscript manager fetches updates from raw.githubusercontent.com.

## What permissions does it need?

Two. `@match *://*/*` so it runs on every site, and `GM_registerMenuCommand` to add the menu entry.

## Does it update by itself?

Yes. It uses `@updateURL` and `@downloadURL` pointing at the GitHub raw file. Your userscript manager checks for updates.
