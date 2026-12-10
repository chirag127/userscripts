---
sidebar:
  label: FAQ
title: Top1000Repos Hide Repositories FAQ
description: Common questions about labels, restoring, Gist sync, privacy and data in the Top1000Repos Hide Repositories userscript.
---

## Does the script hide repositories itself?

No. It only relabels the site's own hide button. The site's click handler
still hides the row, and the site stores the list in its `repo_id_blacklist`
key.

## How do I unhide a repository?

Use the site's Hidden tab. The button tooltip says the same: "Restore this
repository from the site's Hidden tab."

## Do I need a GitHub account to use it?

No. The labels work with no setup. You need a GitHub token and a Gist only if
you want to sync between browsers.

## Is sync on by default?

No. Sync is off until you tick "Enable cloud sync" and save, or click "Create
secret Gist and enable sync" and confirm.

## Is my hidden list private in a secret Gist?

No. A secret Gist is unlisted, not private or encrypted. Anyone with the Gist
URL can read your repository IDs and restore history. GitHub also keeps file
revision history.

## Where is my GitHub token stored?

In your userscript manager storage, under the key `syncConfig`. It is never
written into the Gist and is not logged. It is sent only in the
`Authorization` header of requests to `api.github.com`.

## Why is the token field empty when I reopen Settings?

The dialog never shows the saved token. If you leave the field blank and
save, the saved token is kept.

## What happens if two browsers change the list at the same time?

Each browser writes only its own Gist file, so uploads never overwrite each
other. Each repository has its own logical clock. The higher clock wins, and
on a tie the greater device ID wins. A later sync brings in changes made
during another device's upload.

## Does unhiding sync to my other browsers?

Yes. Restores are kept as tombstone records, so a restore spreads like a hide.

## Why does the page reload after a sync?

The site does not notice storage changes made by the script. If the merged
list differs from the current one, the script reloads the page so the site's
stale list cannot overwrite it. Other open tabs on the site reload when the
hidden list changes, for the same reason.

## Does it sync bookmarks or excluded topics?

No. It syncs only the native `repo_id_blacklist` list.

## How often does it contact GitHub?

Only while sync is on: once at page load, every 60 seconds, and when you
click "Save settings", "Sync now" or the create button. Each request times
out after 30 seconds.

## How do I delete my synced data?

Turning sync off stops requests but does not delete anything. Delete the Gist
in your GitHub account. To clear local data, clear top1000repos.com site
storage and the userscript manager storage. The script has no delete feature.
