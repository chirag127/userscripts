---
sidebar:
  label: Troubleshooting
title: YT Playlist Stats troubleshooting
description: Known limits and fixes for common issues in YT Playlist Stats.
---

## Deep scan fails with a SAPISID or sign-in error

The InnerTube deep scan uses `SAPISIDHASH` authentication and requires a signed-in YouTube account that can read the playlist. Loaded-row stats above the button still work without signing in.

## Some rows have no duration

Private, deleted, or still-loading rows do not expose a readable duration. The script counts them separately and warns that the total duration is a floor, not a ceiling.

## Deep scan count does not match the playlist header

`Ytk.enumeratePlaylist` collapses repeated video IDs to one entry, so a playlist with duplicate videos reports its unique video count.

## The Stats button does not appear immediately

YouTube's playlist sidebar often renders after `document-idle`, and in-app navigation does not reload the page. The script retries mounting on `yt-navigate-finish` and `yt-page-data-updated`. Make sure the core `stats` feature flag is enabled and that `@require` loaded `yt-core-lib-1.4.0.js`.
