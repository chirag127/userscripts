---
sidebar:
  label: FAQ
title: YT Playlist Filter FAQ
description: Answers to common questions about YT Playlist Filter, taken from its code and docs.
---

## Does the filter change or delete anything in my playlist?

No. Rows are only hidden with a `data-ytpf-hidden="1"` attribute and one CSS rule. Nothing is deleted, moved or written to YouTube.

## Where does the Filter button appear?

On the shared toolbar, when you are on a `/playlist` page or on a page that has the watch-page playlist panel. On other YouTube pages the button is not added.

## Is matching case-sensitive?

No. Plain text matching ignores case. Regular expression mode also uses the case-insensitive flag.

## What text does it search?

By default it searches the title and the channel name together. In Settings you can choose title only or channel only. The duration is read but not used for matching.

## What happens if my regular expression is wrong?

A notice says "Invalid regex — using plain text". The query is then matched as plain text.

## Why are some videos not filtered?

The filter only works on rows YouTube has already loaded. Rows that load later as you scroll may not be filtered until you type again. This is linked to a known issue with the "Re-apply as more rows load" setting.

## Will typing in the filter box pause or skip my video?

No. Key presses in the box are stopped from reaching YouTube, so keys like `k`, `j`, digits and `/` type text instead of running player shortcuts.

## How do I clear the filter?

Press Escape in the box, click **Clear filter**, or close the panel with its ✕. Navigating to another page inside YouTube also clears it.

## Do I need an AI API key?

No. Filtering needs no key and makes no network requests. The AI settings belong to the shared yt-core-lib settings popup. They are only used if you click **Test connection** there.

## What data does it store?

Only settings, under the key `ytk.settings` in your userscript manager's storage. yt-core-lib also mirrors them in the site's local storage on <www.youtube.com>. Your query is never stored. It lives in page memory only.

## Why does it need GM_xmlhttpRequest and @connect *?

The shared settings popup has an optional AI **Test connection** button. It needs these grants to reach the AI endpoint you choose. The filter itself does not use them.

## Do I need to install yt-core-lib separately?

No. The script loads yt-core-lib 1.4.0 through `@require`, and your userscript manager fetches it for you.
