---
sidebar:
  label: FAQ
title: FAQ
description: Common questions about the YouTube Codec Info Overlay userscript, answered from its code.
---

## Does the script change how YouTube plays video?

No. It is diagnostic only. It reads the video element and the browser's codec support answers, and shows them. It does not change playback or the page beyond adding the overlay.

## Does "blocked" mean my browser cannot play that codec?

It means `MediaSource.isTypeSupported` returned false for that codec type. That can be the browser itself, or another script that blocks the codec, such as an H.264 forcer. The overlay does not tell you which one caused it.

## Does the codec line show which codec is playing right now?

Not directly. The lines show whether each codec is reported as supported. If VP9 is blocked and H.264 is supported, YouTube has to use H.264. Use the `resolution` line to see the real size of the video.

## Why does the overlay come back after I press Alt+C?

Alt+C removes the box, but the 1 second update timer keeps running. The next update rebuilds the box. So the overlay returns within about 1 second. Alt+C cannot keep it hidden in version 1.0.0.

## Why does Alt+C do nothing while I type?

The hotkey is ignored when focus is in an input, text area, select box or editable content. This stops it from firing while you type in the search box or a comment.

## Why does the overlay say "No video element"?

The page has no `video` element at that moment. That happens on pages without a player, such as the home page. Open a video and the overlay updates within 1 second.

## Why is the current time shown as "—s"?

The script prints `—` when `currentTime` is zero. This happens before playback starts.

## Can I click through the overlay?

Yes. The overlay has `pointer-events: none`, so clicks pass through to the page below. You also cannot select its text.

## Can I move the overlay or change how often it updates?

No. There are no settings. The position (bottom-left), start delay (2 seconds) and refresh rate (1 second) are fixed in the code.

## Does it work on mobile YouTube?

The script matches `m.youtube.com` as well as `www.youtube.com`, so it runs on both.

## Does it work on YouTube videos embedded in other sites?

No. It matches only YouTube's own domains, and `@noframes` stops it from running inside embedded frames.

## Does the script collect or send any data?

No. It stores nothing and makes no network requests. Your userscript manager may check for updates at raw.githubusercontent.com, which is manager behavior, not script code.
