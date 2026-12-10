---
sidebar:
  label: Troubleshooting
title: YT Series Forge troubleshooting
description: Known limits and common issues in YT Series Forge.
---

## Under-reported episode coverage

Coverage is computed from episode numbers parsed from video titles via `Ytk.parseEpisode`. Channels that split episodes into "Part 1/2" or omit episode numbers will under-report coverage.

## Metadata lookup misses or returns HTTP 429

- Metadata lookup matches the exact name you enter; renamed or regional titles may miss. Without a metadata match, Forge runs one round and reports that no episode total was found.
- TVMaze rate-limits requests per IP; repeated runs may briefly receive HTTP `429`.

## Series gaps misses videos further down the playlist

The **Series gaps** report inspects only the rows currently loaded in the DOM. Scroll the playlist to load more rows before running the report.

## Duplicate Series gaps buttons after upgrading

If you previously installed the standalone `yt-playlist-series-gap` userscript, disable it in your userscript manager after verifying Forge's report so both scripts do not add a button to the shared toolbar.
