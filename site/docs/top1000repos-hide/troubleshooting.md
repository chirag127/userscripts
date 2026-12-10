---
sidebar:
  label: Troubleshooting
title: Troubleshoot Top1000Repos Hide Repositories
description: Fixes for label and sync problems, the meaning of each status message, browser notes, and how to report a bug.
---

## The hide button still shows only the icon

- Check that the page URL starts with `https://top1000repos.com/`. The script
  runs nowhere else.
- Check that the script is installed and enabled in your userscript manager.
- The script labels only buttons whose text is exactly the monkey icon, inside
  an `ol > li` row that links to `https://github.com/`. If the site changes
  its layout, the label may stop working. Report it as a bug.

## There is no "Settings…" menu command

The menu command needs `GM_registerMenuCommand`. If your userscript manager
does not provide it, the command is not added. Open the manager menu while a
top1000repos.com tab is active.

## Status messages and fixes

| Message | Cause | Fix |
| --- | --- | --- |
| Cloud sync is off. | Sync is not enabled. | Tick "Enable cloud sync" and save. |
| Enter a token and valid Gist ID in Settings. | Token missing, or Gist ID is not 20 to 64 hexadecimal characters. | Enter both and save. |
| Enter a token and valid Gist ID before enabling sync. | You tried to save with sync on and a missing value. | Fill both fields. |
| Enter a GitHub token first. | You clicked create with an empty token field. | Type the token, even if one is saved. |
| Clear the existing Gist ID before creating another Gist. | The Gist ID field has a value. | Empty the field, then click create. |
| This browser lacks Web Locks; sync is disabled to protect concurrent edits. | The browser has no `navigator.locks`. | Use a browser with the Web Locks API. |
| GitHub returned HTTP *code*. Check token permissions and Gist ID. | GitHub rejected the request. | Check that the token has Gist write permission and the Gist ID is right. |
| GitHub connection failed. Local changes are retained. | Network error. | Check your connection. Sync retries on the next run. |
| GitHub timed out. Local changes are retained. | No answer within 30 seconds. | Wait for the next run or click "Sync now". |
| GitHub returned invalid JSON. | The reply could not be read. | Try again later. |
| Only secret (unlisted) Gists are accepted. | The Gist is public. | Use a secret Gist. |
| Cloud file is truncated; sync stopped without overwriting it. | GitHub marked a device file in the Gist as truncated, or sent no content for it. | Report it as a bug. |
| Unsupported cloud data; sync stopped. | A device file has the wrong format or version. | Check the Gist files. Only `top1000repos-device-*.json` files are read. |
| Invalid cloud record; sync stopped. | A record in a device file is malformed. | Fix or remove the bad device file in the Gist. |
| Invalid saved or cloud JSON; sync stopped. | Saved local state or a Gist file is not valid JSON. | Fix or remove the bad file. |
| Invalid native hidden list; nothing was uploaded. | The site's `repo_id_blacklist` value is not a list of positive whole numbers. | Check the site's own list. |
| Invalid local sync state; sync stopped. | The `top1000repos.sync.v1` value is damaged. | Clearing site storage resets it, but also creates a new device identity. |
| Settings changed; sync cancelled. | You changed settings during a sync. | Sync again. |

In every failure case above, the script stops sync without discarding your
local hidden list.

## Changes do not show up in another browser

- Make sure each browser uses the same Gist ID and has sync on.
- Sync runs every 60 seconds. Click "Sync now" to sync at once.
- A change made while another device was uploading comes through on the next
  sync.

## The page reloads on its own

This is expected. The page reloads after a sync that changes your hidden list.
Other open top1000repos.com tabs reload when the hidden list changes. This
stops the site's stale in-memory list from overwriting the merge.

## Two devices act as one

Clearing site storage creates a new device ID. Copying a browser profile with
its site storage to another device keeps the same ID on both. Do not do that.
Clear site storage on the copy instead.

## Browser and platform notes

- Sync needs the Web Locks API (`navigator.locks`). Without it, sync is off and
  local change recording is skipped.
- The script needs a userscript manager that supports `GM_getValue`,
  `GM_setValue`, `GM_registerMenuCommand` and `GM_xmlhttpRequest`, and allows
  connecting to `api.github.com`.
- The settings dialog uses the browser's native `<dialog>` element and system
  colors.
- The settings form is part of the page. Enter your token only in a trusted
  browser.

## Report a bug

Open an issue at
<https://github.com/chirag127/top1000repos-hide-userscript/issues>.

Include:

- Your browser and userscript manager.
- The script version (shown in the manager; the current source is 1.1.0).
- The status message from the settings dialog.
- Steps to reproduce.

Do not include your GitHub token or your Gist URL.
