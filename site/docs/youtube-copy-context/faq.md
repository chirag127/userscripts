---
sidebar:
  label: FAQ
title: "YouTube Copy Context: FAQ"
description: "Common questions about YouTube Copy Context, answered from the script's code."
---

## What exactly gets copied?

A markdown link in this form:

```
[Video title — Channel name](https://www.youtube.com/watch?v=VIDEO_ID&t=SECONDS)
```

The time is the current playhead position, rounded down to whole seconds.

## Does it work on macOS?

Yes. Wherever the shortcut uses Ctrl, the Cmd key also works.
So the default works as Ctrl+Shift+Y or Cmd+Shift+Y.

## Can I change the shortcut?

Yes. Open the userscript manager menu and choose
**Set copy shortcut (default Ctrl+Shift+Y)**.
Type something like `alt+c` and press OK.
To go back, choose **Reset shortcut to Ctrl+Shift+Y**.

## Which keys can I use?

The shortcut must end in one letter or one digit.
You can add `ctrl`, `shift` and `alt` in any mix.
Other modifier names are ignored.

## Does it work on Shorts or on the home page?

No. It runs only on pages whose address starts with
`www.youtube.com/watch` or `m.youtube.com/watch`.

## Why does it say "Unknown channel"?

The script could not find the channel link on the page.
This can happen if the page has not finished loading.
Wait a moment and press the shortcut again.

## Why does the link start at 0 seconds?

The script uses 0 when it cannot find the video player
or the player's time is not a number.
Press the shortcut after the video has started.

## Does it keep the playlist in the link?

No. The link has only the video ID and the time.
Other parts of the page address are dropped.

## Does the script send my data anywhere?

No. It makes no network requests and uses no outside services.
It reads the page only when you press the shortcut.
It stores only your chosen shortcut in the manager's storage.

## Why does a YouTube hotkey stop working with my shortcut?

When your shortcut matches, the script blocks the key press from reaching YouTube.
This keeps YouTube from acting on the same keys.
Pick a different shortcut if you need that YouTube hotkey.

## Will pressing the shortcut in the search box copy a link?

No. The shortcut is ignored while you type in an input,
a text area or any editable field.

## Which userscript managers work?

Tampermonkey, Violentmonkey, ScriptCat and Userscripts (Safari) are listed as supported.
