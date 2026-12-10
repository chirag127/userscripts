---
sidebar:
  label: FAQ
title: YouTube Multiselect FAQ
description: Common questions about the YouTube Multiselect (API) userscript, answered from its source code.
---

## Which YouTube pages does it work on?

It runs on every page under `https://www.youtube.com/`. It finds video cards on search, home, subscriptions, channel, playlist and watch pages, including Shorts and the newer lockup cards. It does not run inside frames.

## Does it click through YouTube's menus for me?

No. It calls YouTube's InnerTube API (`/youtubei/v1/`) directly with your signed-in session. The only clicks it makes are on in-page "Show more" buttons during Load entire page.

## Where are the settings?

In your userscript manager's menu, not on the page. Open the manager popup or the extension's right-click menu and look under "YouTube Multiselect (API)". You can set the action bar position, turn the confirm prompt on or off, view the current setup, and see the About links.

The settings are saved with `GM_setValue`, so a manager with cloud sync, such as ScriptCat, can copy them across browsers. They are also kept in the site's `localStorage` as a fallback.

## Does it send my data anywhere?

The script does not collect data for its author. Requests go only to <www.youtube.com>, under your own account. Copy and export stay on your device. The donate button and About links only open pages when you click them.

## Can I add videos to a playlist I do not own?

No. YouTube rejects edits to another account's playlist. The script reports this as a 400 error and explains the likely causes.

## What playlist formats can I paste in Save to playlist?

A full URL with `list=`, a bare playlist ID, or an ID with a `VL` prefix. The ID must be 2 to 80 letters, digits, `_` or `-`.

## Why did Not interested skip some videos?

The script uses only the Not interested token that YouTube puts on that exact card. Many surfaces outside Home recommendations do not offer it. It also skips cards where the menu data is ambiguous, cards that changed to a different video, and unknown localized menu variants. It never guesses a token from a video ID. Skipped videos are counted as unresolved or unconfirmed and stay selected.

## Why does it say a channel is already subscribed when it is not, or the reverse?

YouTube serves the subscribed flag from a cache that can lag by minutes. The script treats it as a hint only and sends a subscribe for every resolved channel. Subscribing twice does no harm. To check the real state, open the channel page.

## Can I unsubscribe from many channels at once?

Yes, on the channels feed (`/feed/channels`). Select the channel rows, or use Select all channels, then choose Unsubscribe SELECTED channels. Rows fade as each one is unsubscribed.

## Are there keyboard shortcuts?

No. The only modifier is Shift: Shift-click a checkbox to select every card between it and the last one you clicked.

## What is in the CSV and JSON exports?

`selection.csv` has two columns, `videoId` and `url`, with `https://youtu.be/<id>` links. `selection.json` is an array of the selected video IDs.

## Does it ask before changing my account?

When "Confirm before destructive actions" is ON (the default), it asks before Not interested, subscribing to channels of selected videos, subscribing or unsubscribing selected channels, and removing from a playlist. Saving to Watch Later, saving to a playlist, and liking run without a prompt.
