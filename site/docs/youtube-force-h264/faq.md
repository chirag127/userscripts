---
sidebar:
  label: FAQ
title: YouTube Force H.264 FAQ
description: Common questions about YouTube Force H.264, answered from the script source.
---

## Why would I want H.264 instead of VP9 or AV1?

In a virtual machine or headless system with no GPU, VP9 and AV1 hardware decoding is not available. Software decoding of those codecs can be slow or broken, so video may show static, stutter or fail. H.264 decodes fine in software on the CPU.

## Does it need a GPU or a browser extension other than a userscript manager?

No. It needs only a userscript manager such as ScriptCat, Tampermonkey or Violentmonkey. No GPU is needed.

## Which codecs does it block?

Any type string that matches `/(?:vp\d|av01|av1|opus)/i`. That covers VP8, VP9 (`vp9` and `vp09`), AV1 (`av01` and `av1`) and Opus. H.264 (`avc1`) and AAC (`mp4a`) are left alone.

## Does it change the YouTube page or add buttons?

No. It has no UI, no hotkeys and no settings. It does not touch page elements. It only wraps three browser codec-detection functions.

## Does it collect or send any data?

No. It stores nothing and makes no network requests. It only writes one status line to your local DevTools console. Your userscript manager fetches updates from `raw.githubusercontent.com`.

## How do I know it is working?

Open the DevTools console on YouTube. You should see `[yt-force-h264] patched N codec-surface(s) — YouTube will now prefer H.264.` Then play a video and open **Stats for nerds**. The `codecs:` line should show `avc1` and `mp4a`, not `vp09` or `av01`.

## What does the number N in the console message mean?

It is the count of browser APIs the script patched. The script tries three: `MediaSource.isTypeSupported()`, `HTMLMediaElement.prototype.canPlayType()` and `MediaCapabilities.prototype.decodingInfo()`. An API that the browser does not have, or that fails to patch, is not counted.

## Does it work on mobile YouTube?

It is set to run on `m.youtube.com` as well as `www.youtube.com`.

## Does it work on YouTube videos embedded in other sites?

The script runs only on `www.youtube.com` and `m.youtube.com`, and only in the top-level page (`@noframes`). It does not run in embedded frames.

## Can I choose which codecs to block?

There is no settings panel. You can edit the `BLOCKED` pattern in the script source in your userscript manager. The project says to bump `@version` when you change behavior.

## How do I get VP9 and AV1 back?

Disable or uninstall the script in your userscript manager, then reload YouTube.

## Is there a keyboard shortcut to toggle it?

No. The script has no hotkeys. Use your userscript manager to turn it on or off.
