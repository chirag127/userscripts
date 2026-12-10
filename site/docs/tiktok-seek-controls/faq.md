---
sidebar:
  label: FAQ
title: TikTok Seek Controls FAQ
description: Common questions about TikTok Seek Controls, answered from the script code.
---

## Which sites does it run on?

Only pages that match `https://www.tiktok.com/*`. It does not run inside frames.

## Does it collect or send my data?

No. The script makes no network requests. It stores only the last speed (`rate`) and reads its settings (`cfg`) from your userscript manager's local storage. Your userscript manager may still fetch the icon from TikTok and check for updates on GitHub.

## Can I change how far the arrow keys seek?

Yes, but there is no settings screen. Store a `cfg` object for the script in your userscript manager's storage. `step` sets the arrow key seek (default 5 seconds). `bigStep` sets Shift + arrow and J/L (default 10 seconds). Reload the tab after a change.

## Why does the frame step readout show 0.0s?

The readout shows one decimal place. One frame step is 1/30 of a second by default, which rounds to `0.0`. The video still moves by that amount.

## Is the frame step exact?

It moves by a fixed time, 1/30 of a second by default. You can change it with the `frame` setting. How well it matches a real frame depends on the video's frame rate.

## Which speeds can I pick?

0.25x, 0.5x, 0.75x, 1x, 1.25x, 1.5x, 1.75x, 2x and 3x. `<` steps down and `>` steps up. 0 resets to 1x.

## Does it remember my speed?

Yes, by default. Each `<` or `>` press saves the speed. When TikTok loads a new video at 1x, the script applies the saved speed. Set `remember` to `false` in `cfg` to turn this off.

## Why do the keys not work while I write a comment?

On purpose. The script ignores keys while focus is in an input, a text area, a select box or an editable area. This lets you type normally.

## Will it break Ctrl or Cmd shortcuts?

No. The script ignores every key press while Ctrl or Meta is held.

## Does it block TikTok's own key actions?

Only for the keys it handles. It listens before TikTok does and stops those key events, so TikTok does not also react to them. Other keys pass through unchanged.

## What is the small blue button at the bottom right?

It is the help button. Hover over it to see the key list. Click it to show the list in the on-screen readout.

## Does it change anything on my TikTok account?

No. It changes video playback only. It makes no account changes.
