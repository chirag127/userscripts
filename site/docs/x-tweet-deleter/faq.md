---
sidebar:
  label: FAQ
title: X Tweet Deleter FAQ
description: Answers to common questions about X Tweet Deleter, taken from the script code.
---

## Does pressing Scan timeline delete anything?

No. A scan only reads your timeline and builds a list. Deletion starts only when you press **Delete N**.

## Is there a confirmation dialog?

No pop-up. Pressing **Delete N** is the one confirmation. Check the list before you press it.

## Can I undo a delete?

No. X keeps no trash, and the script cannot restore posts. Save anything you may want back first.

## How many posts can it delete in one run?

Up to the **Max deletes** value, which is 1 to 3200 and defaults to 200. One scan also looks at no more than 3200 timeline entries. For more, run it again after the first run finishes.

## Is the keyword case-sensitive?

No. The keyword and the post text are compared in lower case. It matches any part of the text, so `cat` also matches `catalog`. Line breaks and repeated spaces in posts are treated as single spaces.

## Are reposts deleted?

Only when **Include reposts** is ticked. They are marked `[repost]` in the list. A repost is removed as a repost. The other account's original post is not touched.

## How fast does it delete?

It runs 1 to 5 workers in parallel, 3 by default. Each worker waits a random 150 to 400 ms after each post. On a rate limit or server error it waits about 2.2 seconds and retries once.

## What happens if I press Stop?

No new posts start. Posts already being deleted finish. The log then shows `Stopped.` with the counts.

## Does it remember my settings?

Yes. From, To, Keyword, Include reposts, Max deletes and Workers are saved in `localStorage` under `xtd.settings.v1`. The scanned list and the log are not saved. A reload clears them.

## Does it send my data anywhere?

The script code talks only to the X site you are on, x.com or twitter.com, with your own session. Your userscript manager fetches updates from raw.githubusercontent.com.

## Does it work on twitter.com?

Yes. It runs on both `https://x.com/*` and `https://twitter.com/*` and sends requests to the same site you are on. It does not run inside embedded frames.

## Does it click buttons on the page?

No. It uses the same API endpoints the X web page uses: `statuses/user_timeline` to read and `statuses/destroy` to delete.
