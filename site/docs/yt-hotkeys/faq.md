---
sidebar:
  label: FAQ
title: YT Hotkeys FAQ
description: Answers to common questions about the YT Hotkeys userscript, taken from its code.
---

## Does it work on mobile YouTube?

The script runs on `m.youtube.com` as well as `www.youtube.com`. Each action still needs the matching button on the page. If the button is not there, the key passes through and nothing happens.

## Why does holding A only like the video once?

Like and Dislike toggle state. A held key would like and unlike the video over and over. So the script ignores repeats for these keys. Only Next and Previous repeat.

## Will Like and next remove a like I already gave?

No. The combined actions check the button first. They click it only if the reaction is not already set. Then they click Next after 150 ms.

## Do the keys fire while I type a comment or search?

No, by default. The script ignores keys in inputs, text areas, select boxes, editable areas and YouTube comment boxes. It also ignores keys during text composition, such as an input method editor.

## Are Shift+A and A the same shortcut?

No. They are separate combos, `shift+a` and `a`. That is why the defaults can use A for Like and Shift+A for Like and next.

## What happens if two actions use the same key?

The script checks actions in this order: Like, Dislike, Next video, Previous video, Like + next, Dislike + next. The first one that matches runs. The others do not.

## Why does YouTube still do its own thing when I press a key?

The script blocks the key from YouTube only when its action ran. If the button was missing, the key goes on to YouTube. Also, YouTube has its own shortcuts. These include j, k, l, f, m, c, t, i, digits, arrows, space, Shift+N and Shift+P.

## How do I get the old layout from the older scripts?

Open Settings and click **Use legacy shortcuts (S D N P A X)**. This sets S, D, N, P, A and X. Also disable the old scripts so actions do not run twice.

## Does it collect any data?

No personal data, analytics or telemetry. The shortcuts send no network requests. Settings stay in your userscript manager storage and in YouTube's `localStorage`. They sync to other devices only if you turn on sync in your manager.

## Why does it ask for `GM_xmlhttpRequest` and `@connect *`?

The shared core uses them for its optional AI connection test in the Settings popup. YT Hotkeys itself does not use AI. No request is sent unless you fill in the AI fields and click **Test connection**.

## Does it draw anything on the page?

Not at load. It draws only the Settings popup when you open it, and a short toast if you turned feedback on or used a test action.

## How do I turn it off on YouTube for a while?

Disable the script in your userscript manager. The popup also has an **Enable these shortcuts** toggle, but see [Troubleshooting](/yt-hotkeys/docs/troubleshooting/) for a known issue with saved toggles in version 3.2.0.
