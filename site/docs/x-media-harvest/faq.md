---
sidebar:
  label: FAQ
title: X Media Harvest FAQ
description: Common questions about X Media Harvest, answered from its source code.
---

## Does it download the images and videos?

No. It exports URLs. You can copy them, save a `.txt` list or save a JSON manifest. Use a download manager on the list to fetch the files.

## Can it post, delete or unfollow anything?

No. It only reads from X. It sends GET requests to X's API and optional HEAD requests to media URLs.

## Do I need to be signed in?

Yes. The script needs the `ct0` cookie from your X session. Without it, the scan fails with "no ct0 cookie - sign in to X first".

## What image quality do I get?

Photos are requested with `?name=orig`, which is the original size. For videos and GIFs, the script picks the MP4 variant with the highest bitrate.

## Why does a profile scan include retweets and replies?

The profile source asks the timeline API to include retweets and replies. Any media in them is collected.

## How many items can one scan collect?

Up to the Max items setting. The default is 300 and the maximum is 2000. Each source also stops after 40 pages.

## Are duplicates removed?

Yes. Items are deduped by media URL. The first post that contains a URL is the one shown as its source.

## What does "unchecked" mean after Harvest?

The HEAD request failed in the browser, for example because of CORS. The file may still be fine. The script does not count it as dead.

## A link shows HTTP 403, but it opens fine. Why?

Some CDNs answer 403 to HEAD requests even when a normal GET works. A dead mark can be a false result.

## Where are my settings stored?

In the browser's `localStorage` under `xmh.settings.v1`. It holds the mode, the last target, Max items, the video and verify switches and the worker count. Scan results are not saved and are lost on reload.

## Does it send data anywhere else?

No. Requests go only to x.com or twitter.com and to the X media CDN. There are no analytics or ads.

## Which userscript managers does it support?

The install notes name ScriptCat, Tampermonkey and Violentmonkey. The script uses `@grant none`, so it needs no manager APIs.
