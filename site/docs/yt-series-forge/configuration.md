---
sidebar:
  label: Configuration
title: YT Series Forge configuration
description: Settings and options for YT Series Forge and its read-only series gap report.
---

Open your userscript manager menu and select **Settings…** to configure Forge, gap detection, and the shared AI connection from `yt-core-lib`.

## Forge defaults

| Setting | Default | Meaning |
| --- | --- | --- |
| `channels` | `3` | Fallback number of per-channel playlists |
| `maxRounds` | `3` | Maximum gap-hunting search rounds |
| `maxQueries` | `6` | Search phrasings per round |
| `queriesPerGap` | `4` | Targeted searches per gap round |
| `minEpisodes` | `2` | Minimum episodes a channel must cover |
| `strongCoverage` | `0.5` | Coverage fraction treated as complete enough |
| `maxPlaylists` | `15` | Hard cap on playlists per run |
| `videosPerPlaylist` | `100` | Maximum videos per playlist (created in batches of 50) |
| `reuseExisting` | `true` | Offer an existing playlist instead of creating a duplicate |
| `buildComplete` | `true` | Allow assembling one cross-channel complete playlist |

You can restore the default search phrasings with **Reset the search phrasings** inside **Settings…**.

## Series gap settings

| Setting | Default | Behavior |
| --- | --- | --- |
| `seriesGapMinTitles` | `3` | Minimum numbered titles across loaded rows (clamped to `2`–`50`) |
| `seriesGapBySeason` | `true` | Group seasons separately; turn off to pool episode numbers |
| `seriesGapShowUnnumbered` | `false` | List up to 20 titles that `Ytk.parseEpisode` could not number |

The `features.seriesGap` switch controls only the read-only **Series gaps** report, not Forge.
