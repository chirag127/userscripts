---
sidebar:
  label: FAQ
title: Video Speed Controller FAQ
description: Common questions about the Video Speed Controller userscript, answered from its code.
---

## Which sites does it work on?

It runs on every page (`@match *://*/*`). It works on any `<video>` or `<audio>` element that it can find on the page.

## What are the fastest and slowest speeds?

The script keeps speed between 0.1x and 16x. It rounds speed to two decimal places.

## Can I change the step size or the seek length?

Not from a setting. The step is fixed at 0.25x and the seek length at 5 seconds in the code.

## How do I change the shortcut keys?

The script has no menu for this. It reads the keys from the stored values `k_slower`, `k_faster`, `k_reset`, `k_rewind` and `k_advance`. Change those values in the userscript manager's storage, use lowercase letters, and reload the page.

## Will the shortcuts break my typing?

No. The script ignores keys while an input, textarea, select or editable element has focus. It also ignores any key pressed with Ctrl, Alt or Meta.

## Why does a site's own shortcut for S, D, R, Z or X stop working?

The script listens before the page does. When it handles one of its keys, it stops the page from seeing that key. Change the binding if you need the site's shortcut.

## Which video changes when a page has several?

The one you last moved the mouse over. If there is none, the largest playing video. If nothing plays, the first media element on the page.

## Does it remember my speed?

Yes. The last speed is saved and applied to new media on any page, unless that speed is 1x. The value is global, not per site.

## Why does clicking the badge jump to 1x?

The badge cycles 1x, 1.5x, 2x and 2.5x. If the current speed is not one of these, such as 1.25x, a click starts the cycle again at 1x.

## Can I hide the badge?

Yes. Use the "Overlay badge" command in your userscript manager menu. The choice is saved.

## Can I drag the badge?

No. The script description mentions a draggable overlay, but the current code has no drag handling. The badge stays in the top-left corner of the video.

## Does it collect or send data?

No. It stores only its own settings in the userscript manager's storage on your device. It makes no network requests.
