---
sidebar:
  label: FAQ
title: LinkedIn Withdraw Invites FAQ
description: Answers to common questions about the LinkedIn Withdraw Invites userscript, taken from its code.
---

## Does the dry run change anything on my account?

No. Dry run only scans the page and lists each invite as `would withdraw`. It clicks nothing.

## Will it withdraw invites without asking me?

No. A real run always shows one browser dialog, `Withdraw N invitation(s)?`. If you press Cancel, nothing is withdrawn and the status shows `cancelled`.

## Does Withdraw use the list from my dry run?

No. Pressing Withdraw scans the page again. The count in the confirmation dialog is the number of Withdraw buttons on the page at that moment.

## Which pages does it run on?

Only pages that match `https://www.linkedin.com/mynetwork/*`. The invites must be on the page, so open My Network, then Manage invitations, then Sent.

## Why did it find fewer invites than I have?

The script only sees invites that are loaded on the current page. It works one page at a time. Scroll to load more invites, then run it again.

## Does a `withdrawn` status mean LinkedIn removed the invite?

Not for certain. The script marks an invite `withdrawn` after it clicks the button. It does not check that the invite left the list. Reload the Sent page to see what is really still pending.

## What does `gone` mean?

The invite's Withdraw button was no longer on the page when the script reached it. The script skips it.

## How fast does it go?

One invite at a time. Each invite takes about 400 ms of fixed waits plus a random 180 to 400 ms pause. There is no speed setting. The delays are constants inside the script.

## Can LinkedIn block me for this?

The repository says LinkedIn may rate-limit after a few hundred withdrawals. It rates the risk as gray, because it is a bulk write on your own account.

## Can I stop it partway?

Yes. Press Stop. The script finishes the current invite and stops before the next one.

## Does it collect or send my data?

No. It reads invitee names from the page to show them in its panel. It saves nothing and makes no network requests of its own. LinkedIn's page sends the withdrawal requests when the script clicks LinkedIn's buttons.

## Why does Alt+W not open the panel?

Alt+W is ignored while focus is in an input or a text area. Click an empty part of the page and try again. You can also press the `↩` chip.
