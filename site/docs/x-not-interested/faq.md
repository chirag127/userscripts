---
sidebar:
  label: FAQ
title: FAQ
description: Common questions about the X Not interested quick button userscript.
---

## Does the script send anything to X or anyone else?

No. The script makes no network requests and no direct API calls. It only clicks X's own menu items, as you would. X then handles the feedback.

## Does it store any data?

No. It uses no localStorage, cookies, IndexedDB or userscript storage. Its state lives in memory and ends when the page closes.

## Which reason does it choose?

It always chooses **This post isn't relevant**. It never chooses **Show fewer posts from...**.

## Can I undo it?

The script does not add its own undo. X handles the feedback and any undo it offers.

## Why did nothing happen when I clicked the button?

The script refuses to start while another menu is open. It also ignores a second click while an action is running. Close any open menu and try again.

## Why does it say the action is unavailable?

The menu item **Not interested in this post** did not appear within 2 seconds. Some posts, including your own posts, may not offer it. X's menu must also be in English.

## Does it work if X is in another language?

No. It matches X's English menu text only. In other languages, it shows a notice and the More menu still works as normal.

## Why did the action stop halfway?

Any click, tap or key press while the action is pending cancels it. So do navigating to another page and the post being replaced by another post. Wait until it finishes before you do anything else.

## Can it pick feedback for the wrong post?

The script guards against it. It only acts when the post's own caret reports an open menu and exactly one menu is visible. It looks for the follow-up only inside the original post's timeline cell.

## Why does the button show only an icon?

On screens 700 px wide or less, the text is hidden to save space. The tooltip and accessible label still say **Not interested in this post**.

## Can I change the labels or timeouts?

Not through settings. They are constants in the script: the two menu labels, 2 seconds for the menu and 3 seconds for the follow-up.

## Does it run inside embedded frames?

No. It runs only in the top frame (`@noframes`).
