---
sidebar:
  label: FAQ
title: YouTube Force 480p FAQ
description: Common questions about the YouTube Force 480p userscript, answered from its source.
---

## Why is it called "YouTube Force Max Resolution" if it lowers quality?

That is the script's `@name`. The README notes the name is misleading. The script caps resolution at 480p by default. It does not raise it.

## Does it really keep YouTube at 480p?

It is not verified. The `isTypeSupported` filter only blocks type strings that contain a height token like `1080p`. Real codec strings usually do not contain one, so the filter may rarely match. The CSS scale only changes the displayed size, not the decoded resolution.

## How do I check what resolution I am getting?

Right-click the player and open **Stats for nerds**. Read the current resolution there. The script itself logs nothing to the Console.

## Is there a menu, button or hotkey?

No. The script is a silent background patch. It has no hotkeys, no menu entry and no on-page panel.

## How do I change the cap?

Edit `MAX_HEIGHT` near the top of the script. The default is `480`. The source comment suggests `720` for a higher cap.

## Why are 720p videos still shrunk after I set the cap to 720?

The width check uses a fixed value of 854. A 1280x720 video is wider than 854, so it is still scaled to half size. Change that number in `setQualityCap()` as well.

## Which codecs does it filter?

Only type strings that match `vp09.00.51.08`, `vp09.00.51.09` or any `av01.` string, and that also carry a height token above `MAX_HEIGHT`. Other VP9 profiles and levels are never filtered.

## Which sites does it run on?

`https://www.youtube.com/*` and `https://m.youtube.com/*`. It does not run inside embedded frames, because of `@noframes`.

## Does it collect, store or send any data?

No. It uses `@grant none` and has no storage code and no network requests. It only sets a `__h264Patched` flag on `window.MediaSource` and inline transform styles on video elements in the current page. These end when you close or reload the tab.

## Do I need a GPU?

No. The script is meant for setups without a GPU, such as a virtual machine with software decoding.

## Does it slow YouTube down?

It may add some cost. It watches every change to the whole page with a `MutationObserver` that is never disconnected, and runs its checks on each change.

## Why are there two .user.js files in the repository?

`youtube-force-480p-userscript.user.js` is a byte-identical copy of `youtube-force-480p.user.js`. The install link uses `youtube-force-480p.user.js`.
