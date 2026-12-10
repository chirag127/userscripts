---
sidebar:
  label: Usage
title: YT Playlist Stats usage
description: How to view playlist duration, speed-adjusted watch time, finish clock and channel mix.
---

## Open the stats panel

1. Open a YouTube playlist page (`youtube.com/playlist?list=…`) or a watch page that shows the playlist sidebar panel.
2. Click **Stats** on the shared toolbar at the bottom-left of the page.

The panel reports:

- Rows loaded and rows with a readable duration.
- Total duration and average duration per video.
- Watch time at `1.25×`, `1.5×`, and `2×`.
- Finish-by wall-clock time at your chosen speed and at `1.5×`.
- Channel mix, listing the most frequent channels and their percentage share.

## Run an API deep scan

1. Open the **Playlist stats** panel.
2. Click **Deep scan (API)** to enumerate every video in the playlist through YouTube's InnerTube `browse` endpoint with continuation paging.
3. To run the deep scan automatically whenever you open the panel, enable **Run the API deep scan when the panel opens** (`statsAutoDeepScan`) in **Settings…**.

## Change settings

Open your userscript manager menu and select **Settings…**.

| Key | Default | Meaning |
| --- | --- | --- |
| `statsChannelTop` | `6` | Number of channels listed in the mix (`1` to `20`) |
| `statsFinishSpeed` | `1` | Playback speed used for the primary finish-by clock (`1`, `1.25`, `1.5`, `2`) |
| `statsAutoDeepScan` | `off` | Automatically run the API deep scan when opening the panel |

Turning off the core feature flag `stats` disables the script without uninstalling it.
