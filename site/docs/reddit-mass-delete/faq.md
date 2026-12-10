---
sidebar:
  label: FAQ
title: Reddit Mass Delete FAQ
description: Common questions about Reddit Mass Delete, answered from the script's code.
---

## Can I undo a delete?

No. Deletes on Reddit are permanent. The script cannot undo them. Always use Dry run first and start with a small cap.

## Does a dry run delete anything?

No. Dry run only writes the plan to the log. It shows the number of items, the cap and the mode. It lists up to 25 items. Nothing is sent to Reddit's delete API.

## Why did my new settings not apply?

Settings only take effect when you press **Save**. Analyse, Dry run and Run use the last saved values. Change the fields, press Save, then Analyse again.

## Why did Run not delete everything I selected?

Each run stops at the cap. The default cap is 100. The run takes the first selected rows in table order, which is newest first. Deleted rows leave the table, so press Run again to do the next batch. Or raise the cap and Save.

## Why can I not see my oldest items?

Reddit listings stop at about 1000 items per listing. The script also stops each listing after 12 pages of 100. Narrow the date range to reach older items, then Analyse again.

## Does overwrite work on posts?

No. Overwrite only applies to comments. Posts are always deleted directly, even in overwrite mode.

## What happens if the overwrite fails?

The log shows "edit failed ... deleting anyway". The script then still deletes the comment.

## Does overwriting stop archives from keeping my text?

Not for sure. Third-party archives may still have copies of edited or deleted comments. Overwriting is best effort. Deleted items may also remain in Reddit's backend.

## How does the subreddit filter match?

It compares names without case. A leading `r/` is removed. A blank field means all subreddits.

## Which time zone do the dates use?

Your browser's local time. From starts at 00:00:00 of that day. To ends at 23:59:59 of that day.

## What data does the script store or send?

It stores only your settings, in the userscript manager's storage on your device. Your item list and modhash stay in page memory. Requests go only to the Reddit site you are on. The script code contacts no other host.

## How fast does it delete?

Three workers run at the same time. Each waits 150 to 400 ms between items. Overwrite then delete sends two requests per comment, so it is slower and puts more pressure on rate limits.

## Can I hide the panel?

Yes. Press `Escape` or the × button. A small "reddit · delete" chip appears. Click it, or press `Alt+R`, to show the panel again. The panel opens again on each page load.
