---
sidebar:
  label: FAQ
title: YT Playlist Prune FAQ
description: Answers to common questions about YT Playlist Prune, taken from its code and docs.
---

## Does it delete videos from my playlist?

No. The script only detects. It never removes or edits playlist items. To remove rows, use the separate [yt-multiselect userscript](https://github.com/chirag127/yt-multiselect-userscript) and its "Remove from this playlist" action.

## Why does it not have a remove button?

Removal belongs to yt-multiselect. The project keeps one removal path, because a second one would be a second way to damage a playlist by accident.

## Where does the Prune button appear?

On the shared toolbar, on a `/playlist` page or on a page with the watch-page playlist panel. It is the only UI the script adds.

## Why does it find fewer rows than my playlist has?

It scans only the rows YouTube has rendered. YouTube loads more rows as you scroll. Scroll to the end first, then click **Prune** again. The scan also stops at "Maximum loaded rows to scan", 5000 by default.

## Does it count videos from the recommendations?

No. The scan starts from the playlist container, so recommendation rails are left out.

## How does it decide a video is unavailable?

A row is unavailable when its title starts with `[Deleted`, `[Private` or `[Unavailable`, when the title says something like "private video" or "video unavailable", or when YouTube marks the row as not playable. A row with no video ID also counts when its text mentions private, deleted, unavailable, not available or removed.

## How are duplicates counted?

By the 11-character video ID. The first copy is not counted. Every later copy counts as one duplicate.

## Some unavailable rows have no ID. Why?

A playlist row can be unavailable and carry no video ID at all. It is still reported as unavailable, but no tool can target it by ID. Remove it by hand.

## Does it scan rows hidden by a playlist filter?

Yes. It scans every loaded row in the playlist, including rows a filter has hidden.

## Does it send my playlist anywhere?

No. The scan reads the page, not the API, and sends nothing. Results are not saved.

## Do I need an AI API key?

No. The AI fields belong to the shared yt-core-lib settings popup. They are used only if you click **Test connection** there.

## Why does it ask for GM_xmlhttpRequest and @connect *?

The shared settings popup always shows its AI section, and its **Test connection** button needs these grants. Without them, the test fails. The scan itself makes no requests.
