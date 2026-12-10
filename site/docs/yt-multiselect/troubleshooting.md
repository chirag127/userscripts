---
sidebar:
  label: Troubleshooting
title: Troubleshooting YouTube Multiselect
description: Likely problems with the YouTube Multiselect (API) userscript, their fixes, platform notes and how to report a bug.
---

## The Multiselect button does not appear

- Check that the script is installed and enabled in your userscript manager.
- Check that you are on `https://www.youtube.com/`. The script does not run on other YouTube hosts or inside frames.
- The button is at the bottom right. It hides while selection mode is on, because the action bar replaces it.

## "Not signed in: no SAPISID cookie"

The script could not find your `SAPISID` or `__Secure-3PAPISID` cookie. Reload YouTube and sign in again.

## "HTTP 400" or "YouTube rejected it"

YouTube returns the same 400 error for three different problems:

- The video ID is invalid, deleted or private.
- The playlist ID does not exist.
- The playlist belongs to another account and cannot be edited.

Check the playlist ID and that you own the playlist. Deselect dead videos and try again.

## "HTTP 401" or "HTTP 403"

Your YouTube session may have expired. Reload YouTube and sign in again.

## "HTTP 429" or "Rate limited"

YouTube is limiting requests. Wait a minute, then retry with a smaller selection.

## "Select some videos first."

Nothing usable is selected. Video actions need video selections; channel actions need channel rows selected on the channels feed. If you see "Select some channels first.", go to `/feed/channels` and select channel rows.

## Remove from this playlist is missing

This item appears only when the page URL has a `list=` parameter. Open the playlist itself, then open the `⋮` menu again.

## Removed videos are still shown

The page does not refresh itself after a removal. Reload the page to see the updated playlist.

## Not interested reports unresolved or unconfirmed items

- "No selected videos expose a Not interested action" means none of the selected cards carry that action. Try recommendations on the Home page.
- Unresolved items had no single, clear Not interested token on their card.
- Unconfirmed items were sent, or skipped because the card changed, but YouTube did not confirm them.
- If you navigate to another page during the run, the remaining requests stop and are counted as cancelled.
- Only one Not interested run can go at a time. A second click shows "Not interested is already running."

Items that did not succeed stay selected, so you can retry them.

## Subscribe says a channel failed, or the result looks wrong

- Channels that could not be resolved from a video are counted as unresolved.
- The subscribed flag from YouTube lags by minutes. Do not re-read it right away to check. Open the channel page and look at its subscribe button instead.
- On the channels feed, a bulk subscribe or unsubscribe stops at the first error and shows "Updated N/T channel(s)" with the reason.

## Load entire page does not load everything

It stops after 200 scroll rounds, or when the number of cards stays the same for four rounds in a row. Run it again if YouTube was slow to load more results.

## A Short shows no tick, or the checkbox is hidden

The script puts one checkbox on the outermost card only, to avoid stacked checkboxes on Shorts shelves. If a card still has no checkbox, scroll a little so the page adds it, or close and reopen multiselect.

## Hidden cards do not come back

Hide watched cards and confirmed Not interested items are hidden on the current page view only. Closing multiselect does not show them again. Reload the page.

## The action bar is in the wrong place

Use the manager menu entry "Settings: action bar position…" and enter `bottom-center` or `bottom-right`. In version 3.8.0 the source places the bar centered for both values, so `bottom-right` currently looks the same as `bottom-center`.

## Settings did not save or sync

The script writes to both the manager's storage and the site's `localStorage`. Cross-browser sync depends on your manager's own cloud sync, such as ScriptCat sync. Use "Settings: show current setup" to see the values in effect.

## The settings menu entries are missing

The script adds its entries with `GM_registerMenuCommand`. If your manager does not support menu commands, the entries do not appear, and the defaults apply (bar at bottom center, confirm ON).

## Copy selected URLs does nothing

The copy uses the browser clipboard API. If the browser blocks clipboard access, the bar shows the error. Use Export selection (CSV or JSON) instead.

## Browser and platform notes

- The script needs a userscript manager such as ScriptCat, Tampermonkey or Violentmonkey.
- It uses the browser's Web Crypto (`crypto.subtle`) to build the auth header, so it needs a secure `https` page, which YouTube is.
- Play all selected opens a new tab. Allow pop-ups for youtube.com if the tab is blocked.

## Report a bug

Open an issue at <https://github.com/chirag127/yt-multiselect-userscript/issues>

Include the script version (shown in your manager), your browser and manager, the page type (search, playlist, home and so on), the action you ran, and the exact text the action bar showed. The error text includes the endpoint and HTTP status, which helps find the cause.
