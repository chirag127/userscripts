---
sidebar:
  label: Troubleshooting
title: "YouTube Video Blocker: troubleshooting"
description: "Fixes for common YouTube Video Blocker problems, platform notes, and how to report a bug."
---

## The menu item is missing

- Check that the script is installed and turned on in your userscript manager.
- Check that you are on `www.youtube.com` or `m.youtube.com`. The script does not run on other sites.
- Reload the page. The menu item **Video blocker: open settings** is added when the script starts.
- The menu item needs the manager to support `GM_registerMenuCommand`. ScriptCat, Tampermonkey and Violentmonkey are the supported managers.

## A blocked channel still shows

- Channel names must match the whole name. Check the spelling. Case and extra spaces do not matter.
- If you entered a channel ID, the card may link to the channel by @handle only. The script reads the ID only from a `/channel/` link. Add the @handle or the name too.
- Use the **Block channel** button on one of that channel's cards. It saves the value the card actually shows.
- Make sure you selected **Save lists**. Edits are not applied until you save.

## A keyword does not match

- A regular expression is case-sensitive unless you add the `i` flag.
- A line that starts with a hash and a space, such as `# note`, is a comment and is ignored. Remove the space if you meant a hashtag.
- The script matches the video title only. It does not check descriptions or channel names against keywords.

## Some videos are not hidden at all

The script finds video cards by YouTube's page element names. If YouTube changes its layout, some cards may not be found. Report the page and the card type as a bug (see below).

## Save shows an error

- "not a video ID or video URL" means a line in the video list could not be read. Use an 11-character ID, or a watch, Shorts, `youtu.be`, embed or live link.
- An error on a keyword means its regular expression is not valid. Check the brackets and escapes between the slashes.
- "Could not save lists" means the browser blocked storage. This can happen when the manager's storage is not available and `localStorage` is blocked too.

Nothing is saved while any entry has an error.

## Import shows an error

- "Import is not valid JSON." The text or file is not valid JSON.
- "Import must be a JSON object with channels, keywords and videoIds." The JSON is a list or a plain value, not an object.
- A message that a key "must be a list of strings" means one of `channels`, `keywords` or `videoIds` is not a list of text values.
- "could not read file" means the browser could not read the chosen file.

## Copy export fails

Some browsers block clipboard access. When copy fails, the script selects the export text for you. Press Ctrl+C to copy it, or use **Download file** instead.

## Lists do not update in another tab

Sync between tabs needs the manager's `GM_addValueChangeListener`. If your manager does not provide it, reload the other tab to load the new lists.

## Browser and platform notes

- The script runs on desktop YouTube and on the mobile site `m.youtube.com`.
- If the manager's storage is not available, lists are kept in the browser's `localStorage` for youtube.com. YouTube's own page scripts can read that storage. Clearing YouTube's site data then also clears your lists.
- Uninstalling the script or clearing the manager's storage deletes your lists. Export them first if you want to keep them.

## Check the script locally

If you have a copy of the code, check its syntax with:

```sh
node --check youtube-video-blocker.user.js
```

The automated tests live in the userscripts collection. From that collection's root, run:

```sh
node --test tests/youtube-video-blocker.test.mjs
```

## Report a bug

Open an issue at <https://github.com/chirag127/youtube-video-blocker-userscript/issues>.

Include:

- The script version (shown in your userscript manager; 0.1.0 at the time of writing).
- Your browser and userscript manager.
- The YouTube page where the problem happens, such as Home, Search or the watch page.
- The list entry that did not work, and what you expected.
- Any error text from the status line.
