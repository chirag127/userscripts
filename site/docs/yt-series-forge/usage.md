---
sidebar:
  label: Usage
title: YT Series Forge usage
description: How to forge series playlists and run read-only series gap reports on YouTube.
---

## Forge a series playlist

1. Open YouTube and choose **Settings…** from your userscript manager menu.
2. Under **Actions**, click **Forge a series now** and enter the series name.
3. The script looks up episode counts (TVMaze, then AniList, then TMDB if a key is set), runs search rounds, scores channels by episode coverage and per-episode views, checks for existing playlists to reuse, and optionally makes one final AI decision.
4. Review the preview showing playlist titles, video counts, coverage, and any warnings.
5. Confirm to reuse or create the playlists, or cancel to write nothing.

## Check episode metadata only

Open **Settings…** and click **Check the episode count for a series** to run the metadata lookup without searching or creating playlists.

## Inspect loaded playlist rows for series gaps

1. Open a YouTube playlist page or a watch page with a playlist sidebar, and scroll to load the rows you want to inspect.
2. Click **Series gaps** on the shared toolbar (or run **Series gaps** from the **Settings…** popup).
3. Review the read-only report of missing and duplicate episodes between the lowest and highest observed episode numbers in each season.
