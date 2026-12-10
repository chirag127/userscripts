---
sidebar:
  label: FAQ
title: YT Playlist Stats FAQ
description: Common questions about YT Playlist Stats, answered from its code and README.
---

## Does YT Playlist Stats change or delete anything in my playlist?

No. It is read-only. It never calls a playlist write endpoint, never reorders items, and never removes videos.

## Why is the loaded count smaller than the playlist's total video count?

By default, clicking **Stats** reads only the rows YouTube has rendered in the DOM so far. Scroll down to load more rows, or click **Deep scan (API)** to read the full playlist through YouTube's InnerTube `browse` endpoint.

## Why does Deep scan show fewer videos than YouTube's "N videos" label?

Deep scan uses `Ytk.enumeratePlaylist` from `yt-core-lib`, which deduplicates repeated video IDs. Its result is the count of unique videos, not raw rows. Counting duplicate rows is handled by `yt-playlist-prune-userscript`.

## Why does the panel say the total duration is a floor?

Videos without a readable duration (private, deleted, or still loading) are counted separately instead of treated as zero-length. The reported total is the sum of rows with readable durations, so it is a lower bound.

## Why does it ask for `GM_xmlhttpRequest` and `@connect *` if it only reads YouTube?

The shared settings popup from `yt-core-lib` renders the shared AI connection section and its test button, which uses `GM_xmlhttpRequest`. The stats panel itself only reads the open page and YouTube's same-origin InnerTube API.

## Does it add a custom toolbar or extra menu entries?

No. It adds one userscript menu entry, **Settings…**, and contributes one **Stats** button to the shared `.ytk2-bar` toolbar from `yt-core-lib-1.4.0.js`.
