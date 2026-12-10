---
sidebar:
  label: FAQ
title: GitHub Bulk Unfollow FAQ
description: Common questions about how GitHub Bulk Unfollow works, safety limits, privacy, and behavior, answered from the source code.
---

## Does scanning unfollow anyone?

No. **Scan following** only sends `GET` requests to `https://github.com/<you>?page=N&tab=following` and parses the HTML into the table. Unfollow `POST` requests start only when you click **Unfollow N**.

## Can I undo an unfollow?

No. Each unfollow request takes effect on GitHub right away. To follow an account again, you must open their profile and click Follow manually. Some accounts may not follow you back.

## How does the whitelist work?

The whitelist textarea accepts GitHub logins separated by commas, spaces, or newlines. Matching is case-insensitive and strips any leading `@` character.

During **Scan following**, every login in the whitelist starts unticked. Keep in mind that clicking the **All** button afterward selects up to your configured cap from the top of the table without checking the whitelist again.

## Can it skip mutual followers?

No. Although `skipMutual: false` appears in the script's internal `defaults` object, nothing in the UI or scan logic reads it or checks whether an account follows you back.

## Why is there a hard cap of 500 per run?

`HARD_CAP` is fixed at `500` in the script to limit accidental damage, since unfollowing has no undo. If you want to unfollow more than 500 accounts, finish one batch and click **Scan following** again for the next batch.

## Why does scanning stop at 80 pages?

`MAX_PAGES` is set to `80` in the script. The scanner also stops earlier if a page contains no rows or adds no new logins to the list.

## Does the script send my data anywhere outside GitHub?

No. The script runs with `@grant none` and has no external libraries, analytics, or tracking code. It only communicates with `github.com` (fetching your following pages, posting to `/users/<login>/unfollow`, and loading 48 px avatars from `https://github.com/<login>.png?size=48`). Your userscript manager also checks `raw.githubusercontent.com` for script updates using `@updateURL`.

## Where are my settings and logs stored?

Your `cap`, `concurrency`, and `whitelist` settings are stored in your browser's `localStorage` on the `github.com` origin under `ghbu.settings.v1`. The scanned account list, CSRF tokens, row statuses, and log lines are kept in page memory only and disappear when you reload or close the tab.

## How does the script handle GitHub rate limits or temporary errors?

- **During scanning**: A `150` to `400` ms delay runs between page fetches. If GitHub returns HTTP `429`, scanning stops immediately and logs `Scan failed: rate limited (429)`.
- **During unfollowing**: Workers wait `150` to `400` ms after each account. On HTTP `429` or any `5xx` error, the script waits `2.2` seconds and retries that account once. On any other first-attempt error (such as a network error, `403`, or `session lost`), it waits `0.9` seconds and retries once. If the retry fails, the row is marked `failed` and logged.

## Does it work across GitHub navigation without reloading?

Yes. The script checks `location.href` every `800` ms. If GitHub's single-page navigation removes `.gh-panel` from the DOM, the script mounts the panel again.

## Why does the repository have two identical `.user.js` files?

The repository keeps `gh-bulk-unfollow.user.js` as the main product (and the target of `@updateURL` and `@downloadURL`) alongside an identical copy named `gh-bulk-unfollow-userscript.user.js`. Install `gh-bulk-unfollow.user.js`.

## Does the script work inside iframes or while logged out?

No. It declares `@noframes`, so it runs only in the top-level `github.com` page. You must be signed in so that `<meta name="user-login">` and your GitHub session cookies are present.
