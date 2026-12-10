---
sidebar:
  label: Usage
title: Usage
description: How to install and use the X Not interested quick button userscript.
---

## Install

1. Install a userscript manager: ScriptCat, Tampermonkey, or Violentmonkey.
2. Open the install link: [x-not-interested.user.js](https://raw.githubusercontent.com/chirag127/x-not-interested-userscript/main/x-not-interested.user.js).
3. Confirm the install in your userscript manager.

The manager updates the script from the same raw URL (`@updateURL`).

You can also find it in the [userscripts catalog](https://chirag127.github.io/userscripts/).

## Where it runs

The script runs on these sites:

- `https://x.com/*`
- `https://www.x.com/*`
- `https://twitter.com/*`
- `https://www.twitter.com/*`

It starts at `document-end`, in the top frame only (`@noframes`). It needs no grants (`@grant none`).

## Use it

1. Open an X timeline.
2. Find the sad-face **Not interested** button just before a post's More menu (the three-dot caret).
3. Make sure no other menu is open.
4. Click the button once. Do not click or press keys while it works.
5. The script opens the post's menu, picks **Not interested in this post**, then picks **This post isn't relevant**.
6. X shows its own feedback for the post, including any undo it offers.

While the script works, the button is marked busy and looks faded.

## Example

You see a post that does not interest you. You click its **Not interested** button. Within a few seconds, X replaces the post with its feedback message. The script chose **This post isn't relevant** as the reason.

## Notices

A notice appears at the bottom center of the page and clears after 5 seconds.

| Notice | Meaning |
| --- | --- |
| Close the open menu, then try Not interested again. | Another menu was open, so the script did not start. |
| Not interested is unavailable for this post or language. Use the More menu. | The menu item was not found within 2 seconds. |
| Not interested selected. No matching relevance option appeared for this post. | The first step worked, but the follow-up option did not appear within 3 seconds. |

## Options and settings

There are none. These values are constants in the script:

| Constant | Value | Effect |
| --- | --- | --- |
| Menu label | `Not interested in this post` | The menu item the script clicks. |
| Reason label | `This post isn't relevant` | The follow-up option the script clicks. |
| Menu timeout | 2 seconds | How long it waits for the menu item. |
| Follow-up timeout | 3 seconds | How long it waits for the follow-up option. |
| Notice time | 5 seconds | How long a notice stays on screen. |

## Keyboard

The script adds no keyboard shortcuts. Its button is a normal page button with a visible focus outline.

Any key press while the action is pending cancels it.

## Check the script

There is no build or test suite. To check the syntax:

```sh
node --check x-not-interested.user.js
```

Then test by hand on an X timeline.
