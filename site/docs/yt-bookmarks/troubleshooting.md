---
sidebar:
  label: Troubleshooting
title: YT Bookmarks troubleshooting
description: Likely problems with YT Bookmarks, their fixes, browser notes and how to report a bug.
---

## The Bookmarks button does not appear

- The script acts only on `youtube.com/watch?v=…` pages. It does nothing on the home feed, search or channel pages.
- If you opened the video by clicking inside YouTube, the page check ran on the previous address. Reload the page. This is intended behaviour, not a bug.
- Check that the script is enabled in your userscript manager.
- If the shared library failed to load, the browser console shows `[yt-bookmarks] core did not load` and the script stops. Check that the manager can reach `raw.githubusercontent.com`, then reload.
- The shared library has a feature flag named `bookmarks`. If it is set to off in the shared settings, the script returns early.

## A toast says "The player is not ready yet"

The page has no video element yet. Wait for the player to load, then try again.

## A toast says "Open a video first" or "This page has no video id yet"

The address bar has no valid video id. The id must be the `v=` value with 11 letters, digits, `_` or `-`.
Open a normal watch page and try again.

## A toast says "A bookmark needs a name"

**Use the timestamp as the name when the name is left blank** is off, and you left the name empty. Type a name, or turn the setting on.

## A toast says the video already has 200 bookmarks

Each video holds at most 200 bookmarks. Delete some, then add again.

## My settings change does not stick

This is a known bug in version 1.0.1.
When you click **Save**, the script's own save step writes back the settings as they were when the popup opened.
So **Use the timestamp as the name when the name is left blank** and **List bookmarks in timestamp order** return to their previous values.
A code fix is pending in the repository.

## The page reloads after I save or reset settings

This is expected. The shared settings popup reloads the page after **Save** and after **Reset**.

## My bookmarks are gone

- Bookmarks stay until you delete them, or until you remove the script or its storage. There is no automatic expiry.
- Removing the script or clearing the userscript manager's storage removes them.
- Bookmarks are per browser unless your manager syncs its storage, for example with ScriptCat cloud sync.

## Browser and platform notes

- It runs on `https://www.youtube.com/*` only, and not inside frames.
- It needs a userscript manager that supports `GM_getValue`, `GM_setValue`, `GM_deleteValue`, `GM_registerMenuCommand` and `GM_xmlhttpRequest`. ScriptCat, Tampermonkey and Violentmonkey are named in the install steps.
- Adding a bookmark uses the browser's built-in prompt dialog.

## Report a bug

Open an issue at `https://github.com/chirag127/yt-bookmarks-userscript/issues`.

Include:

- The script version (1.0.1 at the time of writing) and your userscript manager.
- Your browser and its version.
- The steps you took and what you expected.
- Any toast text, and any console line starting with `[yt-bookmarks]`.
