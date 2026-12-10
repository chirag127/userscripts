---
sidebar:
  label: FAQ
title: YT Series Forge FAQ
description: Common questions about YT Series Forge, answered from its code and README.
---

## Does YT Series Forge create or modify playlists without asking?

No. Every playlist write requires explicit confirmation showing playlist titles, video counts, and episode coverage. Creation is non-destructive and never deletes playlists or videos.

## Does it require an AI API key?

No. All gathering (metadata lookup, search rounds, channel enumeration, coverage scoring, and existing playlist checks) is deterministic. When AI is configured in the shared `yt-core-lib` settings, one final AI call proposes ordering and titles; when AI is not configured or fails, the script falls back to deterministic ranking.

## Can the AI invent video or channel IDs?

No. Every ID returned by the AI is validated against the real gathered candidate set. Per-channel playlists accept only that channel's videos, the optional cross-channel complete playlist accepts only known candidate IDs and deduplicates episode numbers, and rejected proposals are reported.

## Where does episode count metadata come from?

In order: TVMaze (keyless), AniList GraphQL (keyless fallback for anime), and TMDB only if you enter a free TMDB key in settings. When TVMaze data is used, its CC BY-SA attribution is included in the playlist description.

## How are channels ranked?

Channels are sorted by distinct covered episodes first, then by `qualityScore(covered, total, views)`:

`round(coverage * 70 + reach * 10 + min(covered, 40) * 0.5)`

Subscriber counts are shown as context only and are never used in the ranking formula.

## What is the difference between Series gaps and Forge?

**Series gaps** is read-only and inspects only the rows currently loaded in an open playlist or watch sidebar to find missing and duplicate episode numbers. It makes no network, AI, or playlist write calls.
