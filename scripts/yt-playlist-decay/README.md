> Canonical maintained source: [chirag127/userscripts](https://github.com/chirag127/userscripts). [Install](https://raw.githubusercontent.com/chirag127/userscripts/main/scripts/yt-playlist-decay/yt-playlist-decay.user.js). Imported from `yt-playlist-decay-userscript`; provenance: [migration manifest](../../docs/migration-manifest.json).

# YT Playlist Decay

Which rows of this playlist are you never going to watch?

The **Decay** button on the shared toolbar scores every row that has rendered and ranks the worst
offenders: score first, then duration. It is a reading exercise, not an action — the script cannot
remove, reorder or play anything.

## The score

| Part | Weight | Why |
|---|---|---|
| Base | 10 | every row starts somewhere |
| Depth in the list | up to 45 | the further down, the longer it has been sitting there unwatched |
| Length | up to 30 | a long video you keep skipping is the expensive one; it stops adding score at 1.5× the "long video" threshold |
| Playlist size | up to 15 | a 400-row playlist is a different problem from a 12-row one |
| Watching progress | −40 | YouTube already shows a red progress bar, so the row is not a stranger |

Clamped to 0–100 and rounded. A row with no readable duration is scored as if it were short, so it
ranks lower than it may deserve — the panel says so when that happens.

A **high score is a candidate to drop, not a verdict.** Nothing is deleted by this script.

## Where it runs

- `youtube.com/playlist?list=…`
- the playlist panel on a watch page

## Settings

One entry — **Settings…** — opens the shared settings popup.

| Field | Key | Default | Purpose |
|---|---|---|---|
| Lowest score to list | `decayMinScore` | 40 | 0–100; lower it to see mildly suspicious rows |
| Rows to show | `decayMaxRows` | 80 | highest score first, 1–300 |
| A long video is this many minutes | `decayLongMinutes` | 60 | the length threshold; 5 minutes is the floor |

The popup also has a **Rank this playlist now** button, and the `Settings…` merge keeps those three
keys in storage.

## What it does not do

- It does not remove anything from the playlist and does not open the row's menu.
- It does not deep-scan through the API. It ranks the rows YouTube has rendered, so scroll a long
  playlist first — the panel repeats that reminder.
- It does not know your watch history. "Watched" means YouTube drew a progress bar on the row.

## Install

Follow the [install guide](https://github.com/chirag127/userscript-install-guide). The script
`@require`s [yt-core-lib](https://github.com/chirag127/yt-core-lib), which is never installed on
its own.

## Docs

Collection documentation is single-sourced in the workspace bundle: `c:\ws\docs\okf\`.
