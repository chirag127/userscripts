---
sidebar:
  label: FAQ
title: FAQ
description: Common questions about TikTok India Unlock, answered from the script's code.
---

## Does this unblock tiktok.com?

No. It is a handoff tool, not a tunnel or proxy. A userscript cannot run on a site that never loads. The script turns a TikTok link into a mirror link and opens it in a new tab.

## If tiktok.com does not load, how do I use it?

The script also runs on urlebird.com, tikwm.com and ssstik.io. Open one of those sites, open the panel, paste the TikTok link and press Enter.

## Which mirror does Enter use?

The first mirror in your list. With the default list, that is urlebird (video).

## Can I log in or post through the mirrors?

No. The README states there is no login on the mirrors.

## How do I add a new mirror?

Click "+ add mirror" in the panel. Enter a template URL with `{id}` for the video id, `{user}` for the handle, or both.

## How do I edit or remove a mirror?

The panel has no edit or remove button. It can only add mirrors. The list lives in your userscript manager's storage under the key `mirrors`. Clearing the script's storage brings back the four default mirrors.

## Where is my mirror list stored?

Only in your userscript manager's local storage, through `GM_setValue`. Nothing is stored on a server.

## Does the script send my data anywhere?

The script makes no network requests of its own. It only opens a new tab to a mirror when you click Open or press Enter. The video id and handle are part of that mirror URL. Your manager may fetch the icon from tiktok.com and updates from raw.githubusercontent.com.

## Which permissions does it use?

- `GM_getValue` to load the saved mirror list.
- `GM_setValue` to save the list after you add a mirror.
- `GM_registerMenuCommand` to add the "Open through a mirror" menu entry.

## Why does Alt+U not work in a text box?

On purpose. The shortcut is ignored while focus is in an input or textarea, so it does not fire while you type.

## Why are there two .user.js files in the repo?

`tiktok-india-unlock.user.js` and `tiktok-india-unlock-userscript.user.js` are identical copies. Install from the link in the README, which points to `tiktok-india-unlock.user.js`.

## Is it free?

Yes. It is open source under the MIT license.
