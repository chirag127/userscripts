---
sidebar:
  label: FAQ
title: Account Self-Bot FAQ
description: Answers to common questions about Account Self-Bot, taken from its code.
---

## Will it delete anything the first time I run it?

No. Dry run is on by default. The first run only shows a count of what it would do. You must switch dry run OFF in the right-click menu before it acts.

## Can my account get banned?

Yes, it can. Discord's and X's Terms of Service prohibit automating user actions. Your account may be rate-limited or banned. The delay, jitter and session cap make the pattern look less like a burst, but they do not remove the risk.

## Does it only delete my own messages?

That is the goal, but the code does not enforce it well. It collects message rows that have an author and a message id. It does not compare the author with your user id. It may select other people's messages. Run it in dry run first and check the count.

## Can I undo a delete or an unfollow?

No. The actions happen on Discord or X. The script has no undo.

## Why do I not see the menu on other websites?

The script loads on every site, but the menu only opens when the site name ends in discord.com, x.com or twitter.com. On other sites the right-click handler does nothing.

## Why is my browser's normal right-click menu gone on Discord and X?

The script replaces it with its own menu on those sites. To get the normal menu back, turn the script off in your userscript manager.

## Does the script send my data anywhere?

No. It makes no network requests. It only clicks the site's own buttons, and the site sends its usual requests to its own servers. It stores only its four settings in the site's `localStorage`.

## How many items does one run handle?

At most the "Max per session" value. The default is 50 and the maximum is 500. To do more, right-click and run the action again.

## How fast does it go?

It waits the "Delay" value after each action. The default is 2000 ms and the minimum is 500 ms. Each wait adds 0 to 499 ms of random jitter. Discord deletes and X unfollows add a short extra wait for the confirm dialog.

## Why are my settings different on discord.com and x.com?

Settings are saved in each site's own `localStorage`. Each site has its own copy, so change them on each site you use.

## Does it work inside frames or embedded pages?

No. The script uses `@noframes`, so it runs only in the top-level page.

## Is there a changelog?

The repo has no changelog file. The current version in the script header is 1.0.1.
