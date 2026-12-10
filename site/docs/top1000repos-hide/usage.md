---
sidebar:
  label: Usage
title: Install and use Top1000Repos Hide Repositories
description: Step-by-step install, the settings dialog, every sync option, and examples for the Top1000Repos Hide Repositories userscript.
---

## Install

1. Install a userscript manager. Follow the guide at
   <https://github.com/chirag127/userscript-install-guide>.
2. Open
   <https://raw.githubusercontent.com/chirag127/top1000repos-hide-userscript/main/top1000repos-hide.user.js>.
3. Confirm the install in your userscript manager.
4. Open <https://top1000repos.com/>. The hide buttons now read "Hide repo".

The full catalog of scripts is at <https://chirag127.github.io/userscripts/>.

The script asks the manager for these permissions:

| Permission | Why |
| --- | --- |
| `@match https://top1000repos.com/*` | Runs only on top1000repos.com. |
| `GM_getValue` | Reads the saved sync settings. |
| `GM_setValue` | Saves the sync settings. |
| `GM_registerMenuCommand` | Adds the "Settings…" menu command. |
| `GM_xmlhttpRequest` | Calls the GitHub Gist API for opt-in sync. |
| `@connect api.github.com` | Allows requests only to the GitHub API host. |

## Hide and restore repositories

1. Click "Hide repo" on a row. The site's own handler hides it.
2. To restore a repository, open the site's Hidden tab and restore it there.

The label works with no setup. You do not need to turn on sync.

## Set up sync with an existing Gist

1. Create a GitHub token with Gist write permission. Use a dedicated token.
2. Create a secret Gist on GitHub and copy its ID.
3. On top1000repos.com, open your userscript manager menu and choose
   "Settings…".
4. Enter the token in "GitHub token".
5. Enter the ID in "Secret Gist ID".
6. Tick "Enable cloud sync".
7. Click "Save settings". The script saves and then syncs at once.
8. Repeat steps 3 to 7 in each browser, with the same Gist ID.

## Set up sync with a new Gist

1. Open "Settings…".
2. Enter your GitHub token.
3. Leave "Secret Gist ID" empty. The script refuses to create a Gist while the
   field has a value.
4. Click "Create secret Gist and enable sync".
5. Confirm the prompt: "Create an unlisted, not private, GitHub Gist and
   upload your hidden repository IDs and restore history?"
6. The script creates a secret Gist with the description "Top1000Repos hidden
   repository sync" and a file `top1000repos-sync.json`. It fills in the Gist
   ID, ticks "Enable cloud sync", saves and syncs.
7. Copy the Gist ID from the dialog and use it in your other browsers.

## Settings dialog

| Control | Effect |
| --- | --- |
| Enable cloud sync | Turns sync on or off. Off by default. Local hiding works either way. |
| GitHub token | A token with Gist write permission. The field is always shown empty. If you leave it blank, the saved token is kept. |
| Secret Gist ID | The Gist to sync with. It must be 20 to 64 hexadecimal characters. |
| Status line | Shows the latest message, such as "Cloud sync is off." or "Synced. Hidden and restored repositories are up to date." |
| Save settings | Saves the settings, then runs a sync if sync is on. |
| Create secret Gist and enable sync | Creates a new secret Gist after confirmation, then enables sync and syncs. |
| Sync now | Saves the current settings, then syncs. |
| Reload page | Reloads the page. |
| Close | Closes the dialog. |

You cannot save with sync on unless both a token and a valid Gist ID are
present. The dialog then shows "Enter a token and valid Gist ID before
enabling sync."

## When sync runs

- At page load, when sync is on.
- Every 60 seconds, when sync is on.
- When you click "Save settings", "Sync now" or "Create secret Gist and
  enable sync".

Local hide and restore changes are recorded every second, even while sync is
off. After a sync that changes your list, the page reloads.

## Turn sync off

1. Open "Settings…".
2. Untick "Enable cloud sync".
3. Click "Save settings". The status shows "Cloud sync disabled. Local hiding
   still works."

This stops network requests. It does not delete the Gist. Delete the Gist on
GitHub yourself if you want the data gone.

## Keyboard shortcuts

The script defines no keyboard shortcuts. Open the settings from the
userscript manager menu.

## What is stored in the Gist

Each browser writes one file named `top1000repos-device-<device-id>.json`. It
holds a version number and the hide and restore events: repository ID,
hidden or restored, clock value and device ID. The token is never written.

## Example: two browsers

1. Browser A hides repository 1. Browser B hides repository 2.
2. Both browsers sync with the same Gist.
3. After the next sync in each browser, both show repositories 1 and 2 as
   hidden.
4. Browser A restores repository 1 and syncs. Browser B syncs and repository 1
   is restored there too.

## Run the tests

From the repo root, with no build step:

```sh
node test_sync.cjs
```

Healthy output:

```text
PASS: concurrent device merge, unhide, rehide, opt-out, validation, malformed-cloud preservation
```

```sh
python test_browser.py
```

This needs Playwright and Chromium. Healthy output:

```text
PASS: labels, preserved native click handler, untouched bookmark, dynamic rows
```

The sync test uses a simulated GitHub transport. It does not create or change
a real Gist.
