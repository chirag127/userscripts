---
sidebar:
  label: FAQ
title: YouTube Highest Quality FAQ
description: Answers to common questions about the YouTube Highest Quality userscript, taken from its code.
---

## Do I need to click the button?

No. The script pins the current video to the best quality on its own. The button is optional. It sets your account-wide preference so new videos start at max quality without the script stepping in.

## Why does my video jump back to high quality after I pick a lower one?

The script cannot tell a manual downgrade from an adaptive drop. When the quality falls below the best level, it waits 400 ms and pins it again. A manual lower choice is therefore overridden. To keep a lower quality, turn the script off in your userscript manager.

## Does it respect Auto mode?

Not for the current video. The pin runs when the script attaches and when playback starts, whatever mode is selected. The script never targets `auto` as a resolution, because `auto` is a mode. Clicking the button replaces an `auto` account preference with the top `NNNp` entry.

## Will it check my connection speed?

No. It pins the highest resolution the current video offers, from the player's own list. A slow connection may buffer.

## Why not just use setPlaybackQuality()?

That call applies only to the current video, and the adaptive algorithm usually overrides it. The script uses `setPlaybackQualityRange(best, best)` instead. The adaptive algorithm must stay inside that range.

## How does the button change my account preference?

YouTube has no public setter for the preference in current builds. So the script drives the settings menu the way a user would: it opens the gear menu, clicks **Quality**, picks the highest `NNNp` entry, and closes the menu. If any expected element is missing, it stops rather than guess.

## Will it slow down YouTube?

The script reacts to player events and does not poll on a timer. A `MutationObserver` finds the player, and checks are batched with `requestAnimationFrame`. It skips the quality change when the video is already at the best level. A `WeakSet` guard stops listeners from stacking on the same player.

## Does it collect or send any data?

No. It reads only the player's quality state in the page. It stores nothing itself and makes no network requests. Your userscript manager loads the icon from `www.youtube.com` and checks for updates at `raw.githubusercontent.com`.

## Are there any settings?

No. Behavior is fixed in code: the quality ranking, the 400 ms grace period, and menu polling of 20 tries at 60 ms.

## Does it work on embedded videos on other sites?

No. It matches only `https://www.youtube.com/*`, and `@noframes` keeps it out of embedded frames.

## What quality levels does it know?

From worst to best: `tiny`, `small`, `medium`, `large`, `hd720`, `hd1080`, `hd1440`, `hd2160`, `hd2880` and `hd4320`. It picks the highest one the video lists.

## Does it need special permissions?

No. It uses `@grant none`, so it needs no userscript manager APIs and runs in the page context.
