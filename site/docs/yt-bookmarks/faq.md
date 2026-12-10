---
sidebar:
  label: FAQ
title: YT Bookmarks FAQ
description: Common questions about YT Bookmarks, answered from its source code and README.
---

## Where are my bookmarks stored?

In your userscript manager's storage, under one key per video: `ytk.bm.<videoId>`.
The shared yt-core library also writes a copy to youtube.com `localStorage`.

## Are my bookmarks sent to YouTube or anyone else?

The script makes no network request of its own. Bookmarks are not sent anywhere.
However, YouTube's own page scripts can read the `localStorage` copy.
If you use ScriptCat cloud sync or backup, the manager may copy its storage between your browsers.

## Do bookmarks sync with my YouTube account?

No. They live only in your browser and your userscript manager.

## Will a bookmark still work if the video is in a different playlist?

Yes. Bookmarks are tied to the video id, not the playlist. The same video opened from any playlist shows the same bookmarks.

## What happens if I add a bookmark at a second that already has one?

The new bookmark replaces the old one. Pressing the button twice does not create two identical rows.

## How many bookmarks can one video have?

Up to 200. Labels are cut to 120 characters.

## Can I save a bookmark without a name?

Only when **Use the timestamp as the name when the name is left blank** is on. Then a blank name becomes the timestamp.
When it is off, a blank name is refused with the toast "A bookmark needs a name".

## Why does the list order differ from the order I added them?

**List bookmarks in timestamp order** is on by default, so rows are sorted by time. Turn it off to see them in the order you added them.
The stored order is always the order you added them. Delete still removes the right row in either view.

## Does jumping to a bookmark start playback or change my history?

Jumping only sets the player's current time. It does not call play, touch a playlist, or change your watch history or resume position.

## Does it add chapters or comments to the video?

No. Chapters, cards and comments are the uploader's fields. The script does not create them.

## Why does the script need GM_xmlhttpRequest and access to any site?

The shared settings popup has an AI section with a **Test connection** button. That button needs `GM_xmlhttpRequest` and `@connect *` to reach the endpoint you enter. YT Bookmarks itself never makes a request.

## Are there keyboard shortcuts?

No. Use the **Bookmarks** toolbar button and the **Settings…** menu entry.
