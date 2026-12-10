---
sidebar:
  label: FAQ
title: X Thread Export FAQ
description: Common questions about X Thread Export, answered from the script's code.
---

## Does the script change anything on my X account?

No. It only reads. It sends `GET` requests and never posts, deletes or follows anything. The only outputs are local files and the clipboard.

## Do I need to sign in?

Yes. The script needs the `ct0` cookie that X sets when you are signed in. Without it, the scan stops with "No ct0 cookie - sign in to X first."

## Is my data sent anywhere?

No. Requests go only to the X site you are on, with your own session. Nothing goes to the developer or any other host. The script has no server and no analytics.

## What does it save in my browser?

Only the panel options, in `localStorage` under the key `xte.settings.v1`. Scanned posts stay in page memory and are gone after a reload.

## How many posts can it export?

Up to the **Max posts** option, which is 1 to 2000 and 400 by default. Parent posts are capped at 40, and replies at 25 pages of 20.

## Can I start from a reply in the middle of a thread?

Yes. With **Include parent posts** on, the script walks up from that reply to the root. Then it fetches the replies of the whole conversation.

## Does it download images and videos?

No. It writes media URLs into the export as text. Photos use the original size. Videos use the highest-bitrate MP4. These URLs can expire.

## Can I export without media links?

Yes. Turn off **Include media URLs** in Options. Media lists are then empty in the preview and in both exports.

## Why are posts in the export ordered the way they are?

Posts are sorted by time, oldest first. Posts with the same time are sorted by id. The first post in the list sets the Markdown title and the source URL.

## Does it work on twitter.com?

Yes. The script runs on both `x.com` and `twitter.com`. Post URLs in exports always use `https://x.com/`.

## What happens if the replies endpoint fails?

The script logs "Conversation endpoint failed" and reads the posts shown on the page instead. Those posts have no display name or reply-to id, and only photos are picked up. Scroll the thread first so more posts are on the page.

## Can I move or hide the panel?

Yes. Drag the header to move it and drag the corner to resize it. The – button collapses it to a small button at the bottom left. Alt+Shift+E shows or hides it.
