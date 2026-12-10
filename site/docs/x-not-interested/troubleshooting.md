---
sidebar:
  label: Troubleshooting
title: Troubleshooting
description: Fixes for common problems with the X Not interested quick button userscript, and how to report a bug.
---

## No button appears on posts

- Check that the script is installed and turned on in your userscript manager.
- Check that you are on `x.com`, `www.x.com`, `twitter.com` or `www.twitter.com`.
- The button is placed just before each post's More menu (the caret). Posts without that menu do not get a button.
- The script runs in the top frame only. Embedded X frames on other sites do not get buttons.

## "Close the open menu, then try Not interested again."

Another menu was open on the page. Close it, then click the button again.

## "Not interested is unavailable for this post or language. Use the More menu."

The item **Not interested in this post** did not appear within 2 seconds.

- Some posts, including your own posts, may not offer this action.
- X's interface must be in English. Switch X to English, or use the More menu by hand.

## "Not interested selected. No matching relevance option appeared for this post."

The first step worked. The **This post isn't relevant** option did not appear within 3 seconds, or more than one matching option appeared. Pick a reason by hand in X's panel if you need one.

## The action stops without a notice

A pending action is cancelled, with no notice, when:

- you click, tap or press a key,
- the page address changes,
- the post's menu button is removed from the page,
- the timeline cell is removed or shows another post.

Click the button again and wait for it to finish.

## Clicking the button again does nothing

While an action runs, the button is marked busy and further clicks are ignored. Wait for it to finish or cancel.

## Browser and platform notes

- Supported userscript managers: ScriptCat, Tampermonkey and Violentmonkey.
- On screens 700 px wide or less, the button shows only its icon.
- The script needs no special permissions (`@grant none`).

## Check the script file

If you edited the script, check its syntax:

```sh
node --check x-not-interested.user.js
```

## Report a bug

Open an issue at [github.com/chirag127/x-not-interested-userscript/issues](https://github.com/chirag127/x-not-interested-userscript/issues).

Include:

- your browser and userscript manager,
- the script version (shown in your manager; the current source is 1.1.0),
- X's interface language,
- the notice you saw, if any,
- what you clicked and what happened.
