---
sidebar:
  label: FAQ
title: FAQ
description: Common questions about Instagram Unfollow Non-Followers, answered from the script's code.
---

## Does Analyse change anything on my account?

No. Analyse only reads your following and followers lists. Nothing is unfollowed until you press Unfollow and confirm the dialog.

## Does the dry run send anything?

No. Dry run only writes the plan to the log. It shows how many accounts would go and lists the first 20 usernames.

## How many accounts can one run unfollow?

At most the hard cap. The default is 50. The settings field accepts 1 to 500. The selection is cut to the cap before the run starts.

## How do I keep someone I do not want to lose?

Press the star on their row, or add their username to the whitelist in Settings, one per line. Whitelisted accounts cannot be checked and are never unfollowed. The whitelist is saved between visits.

## Can I undo an unfollow?

No. Unfollowing is permanent, and the script has no bulk re-follow. You would have to follow each account again by hand.

## Why does an account that follows me show as "not back"?

The lists come from Instagram's server and can be a few seconds stale. Also, a private account that has asked to follow you, but that you have not approved, still counts as not following back.

## Where is my data sent?

Only to `www.instagram.com`, with your own logged-in session. The table also loads profile pictures from the image links Instagram returns. The code contacts no developer server and no analytics.

## What does the script store?

Only your settings: the hard cap, the whitelist, and the panel position and size. They are kept in your userscript manager's storage. The account lists stay in page memory and are gone when you reload.

## Is it safe for my account?

It drives your real account. Unfollowing too fast can trigger a temporary action block. That is why the script uses a cap, 3 paced workers, a random wait between requests and a back-off on rate limits. Start with a cap of 20 to 50.

## Can I stop a run halfway?

Yes. Pause holds the workers until you press it again. Stop ends the run after the requests already sent. The log then shows how many were done.

## How do I open the panel if I hid it?

Press Alt+U, or click the small "IG · unfollow" button in the bottom-right corner.

## Does it run inside embedded frames?

No. The script uses `@noframes`, so it runs only in the top Instagram page.
