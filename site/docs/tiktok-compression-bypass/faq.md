---
sidebar:
  label: FAQ
title: TikTok Compression Bypass FAQ
description: Common questions about TikTok Compression Bypass, answered from the script's code and docs.
---

## Does it download videos?

No. It only plays a stream URL in an overlay video on the page. Nothing is saved to disk.

## Does it pick the highest quality for me?

No. The list shows each variant's `ratio` value and the end of its `file_id`. It does not rank by bitrate. You pick the source yourself.

## Where do the variants come from?

From requests TikTok's own page makes. The script records every request URL that contains `/aweme/v1/play/`. It watches `fetch` and XHR calls, and it reads the browser performance buffer and the current video source when you open the panel or press Rescan.

## Can it get a quality TikTok never sent?

No. It only offers encodes the page already received.

## Why does it play in an overlay instead of TikTok's own player?

TikTok's player keeps control of its `<video>` element. The code notes that setting a new source on it leaves the element with no source. A separate video element loads the same URL fine, so the script lays one exactly over the original.

## How do I get back to TikTok's normal player?

Press Restore in the panel. It removes the overlay and makes TikTok's player visible again. Closing the panel with × does not do this.

## Why does the list keep growing?

The list is never cleared during a session. Sources from every video you watch in that tab pile up in one list. Reloading the tab starts a fresh list.

## Does it keep any data?

No. Captured URLs and the log live only in page memory. Nothing goes to userscript storage, `localStorage`, cookies or disk. The script sends no data anywhere.

## Are there any settings?

No. The Alt+Q shortcut and the `https://www.tiktok.com/*` match pattern are fixed in the script.

## Does it work in embedded TikTok players on other sites?

No. It runs only on `https://www.tiktok.com/*`, and the `@noframes` header stops it from running inside frames.

## Does it need special permissions?

No. It uses `@grant none`, so it runs with normal page privileges and no userscript manager APIs.

## Which userscript managers can I use?

The project names ScriptCat, Tampermonkey and Violentmonkey. See the [install guide](https://github.com/chirag127/userscript-install-guide).
