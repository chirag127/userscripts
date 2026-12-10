---
sidebar:
  label: FAQ
title: TikTok Live Chat Log FAQ
description: Common questions about TikTok Live Chat Log, answered from the script source.
---

## Do I need to keep the panel open to record chat?

No. Capture runs whenever the script finds the chat container, with the panel open or closed. The panel only shows the rows.

## Why are older messages missing from the log?

The script records only messages that TikTok adds after the observer attaches. Messages already on screen when it attaches are never read. Messages that arrive while capture is paused are also not recorded.

## Is my chat log saved if I reload the page?

No. Rows live only in the tab's memory. Reloading or closing the tab deletes them. Export with CSV or JSON first if you want to keep them.

## Does the script send my data anywhere?

No. The script makes no network requests. Data leaves the tab only when you click CSV or JSON (a file saved on your device) or Copy (your clipboard). Your userscript manager may still check for updates at raw.githubusercontent.com.

## Does the export include only the filtered rows?

No. CSV, JSON and Copy always include all captured rows. The filter changes only the list on screen.

## How many messages can it hold?

Up to 5000 rows in memory. Past that, the oldest row is dropped for each new one. The panel shows the last 400 rows that match the filter.

## How does it detect gifts?

A row is marked as a gift when the chat node's class name contains "gift" or "Gift". It does not read gift names or values. The `gift` field is `true` or `false`.

## Why do some rows look like duplicates or are not chat messages?

The script records every element added under the chat container, including nested ones. Join notices, wrappers and other nodes can appear as extra rows. When no message element is found, it uses the node's full text.

## Can I change the selectors or the row limits?

Not through a setting. There are no options. The selectors and the 5000 and 400 limits are fixed values in the source code.

## Does it work on embedded TikTok players on other sites?

No. It runs only on `https://www.tiktok.com/*` pages and only in the top-level page, not in frames.

## Does Clear ask for confirmation?

No. Clear deletes all captured rows at once. There is no undo.

## Does it change anything on my TikTok account?

No. The script is read-only. It reads chat text that TikTok shows on the page and makes no account changes.
