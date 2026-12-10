---
sidebar:
  label: FAQ
title: X Mass Unfollow FAQ
description: Common questions about X Mass Unfollow, answered from the script's code.
---

## Does pressing Scan following unfollow anyone?

No. The scan only reads your following list and builds the queue. Unfollows start only when you press **Unfollow N**, and that needs one press.

## Can I undo an unfollow?

No. Unfollows apply to your X account at once, and the script has no undo. To follow someone again, do it by hand on X. A protected account must approve you again.

## Why are some accounts not ticked after a scan?

Each held-back row shows its reason. "whitelist" means the handle is in your whitelist. "protected" and "mutual" come from the two skip rules. "over cap" means the account passed the rules but the cap was already reached.

## Can I unfollow an account that was held back?

Yes. Tick its checkbox. Ticking rows by hand is not limited by the cap, so the **Unfollow N** count can go above the cap.

## Does the All button respect my whitelist and skip rules?

No. **All** ticks rows from the top of the list until the cap is reached, including whitelisted, protected and mutual accounts. It clears their hold-back reason. Check the queue after you press **All**, or scan again to apply the rules.

## How many accounts can it handle?

The cap setting goes up to 1000 per run. A scan reads up to 100 pages of 200 accounts, which is 20,000 accounts.

## How fast does it unfollow?

It runs 1 to 5 workers at the same time (3 by default). Each worker waits a random 150 to 400 ms after each unfollow.

## What happens when X rate-limits me?

If an unfollow gets a 429 response, the script waits about 2.5 seconds and tries once more. If that also fails, the row shows "failed" and the log says the account "failed twice". The run goes on with the next account.

## What data does it store or send?

It stores only your settings, in `localStorage` under `xmu.settings.v1`. Your following list, the queue and the log stay in page memory and are gone on reload. Requests go only to the X site you are on, with your own session. Nothing goes to the author or any other service.

## Does it work on twitter.com?

Yes. It runs on both x.com and twitter.com and sends its requests to the site you are on.

## Do I need to set up an API key?

No. It uses your signed-in X session in the browser. It reads the `ct0` cookie for the CSRF header, and a bearer value from the page or a built-in web-client value.

## What happens when I move to another page on X?

The panel stays and keeps its state. If you have not scanned yet, the list is cleared and the status says "Route changed - scan again." If you closed the panel with `×`, it comes back when you move to another page on X or reload.
