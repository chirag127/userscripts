---
sidebar:
  label: FAQ
title: Instagram Story Viewer FAQ
description: Answers to common questions about the Instagram Story Viewer userscript, taken from its code.
---

## Does the account owner see that I watched their story?

Not by default. The script only reads the story. A view is recorded only when you tick **mark seen**. Then it posts to Instagram's `media/seen` endpoint for each item it shows.

## Does the script follow the account?

No. It creates no follows.

## Why do I need to be signed in?

The story endpoints need an Instagram session, even for public accounts. The script sends its requests with your normal Instagram cookies.

## Can I watch stories from private accounts?

Only if you already have an approved follow, and even then Instagram may return an empty story. When an account is private, the log warns that stories may be empty.

## Where do downloads go?

They go through your browser's normal download flow. Files are named like `ig-<username>-01.jpg` or `ig-<username>-01.mp4`.

## Why did a file open in a new tab instead of downloading?

The script first fetches the file and saves it directly. If the media server blocks that fetch, it opens the file in a new tab instead. You can save it from there.

## Does the script store anything?

No. It uses `@grant none` and writes no storage or cookies. Everything is gone when you reload the page, including the mark seen choice.

## Does it send my data anywhere?

No. All API calls go to `www.instagram.com`. Media files come from the addresses Instagram returns. Nothing goes to the author or any other service.

## In what order are the items shown?

In the order Instagram sends them. The script does not sort them.

## Can I hide the panel?

Yes. Press the × in the panel header, or press Esc while the viewer is closed. A small "IG · story" chip stays in the corner. Click it to bring the panel back. The panel also comes back when you reload the page.

## Will the keys get in the way when I type a comment or message?

No. The script ignores its keys while a text field or editable area has focus.

## Does it work in frames or on other Instagram domains?

No. It runs only on `https://www.instagram.com/*` and only in the top-level page.
