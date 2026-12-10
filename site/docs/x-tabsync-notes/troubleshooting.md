---
sidebar:
  label: Troubleshooting
title: Troubleshooting TabSync Notes
description: Likely problems with TabSync Notes and their fixes, platform notes, and how to report a bug.
---

## Notes do not appear in my other tab

- Open the panel in the other tab. The list updates live only while the panel is open. Opening it always loads the current notes.
- Check that the other tab is an `http` or `https` page. The script does not run on other pages.
- Check that your manager provides `GM_addValueChangeListener`. Without it, the script logs "no cross-tab listener available; notes will not sync live." to the browser console, and notes do not sync live.
- Both tabs must be in the same browser profile and the same manager. Notes live in that manager's storage.

## The menu commands are missing

- The script runs only in the top-level page, not in iframes.
- It runs at `document-idle`, so the commands appear after the page has loaded.
- Check that the script is installed and turned on in your manager.

## "Nothing selected on the page" when I save a selection

- Select text first, then use the menu command or the panel's Save selection button.
- Inside a text field, the selected part of the field's text is used. A collapsed cursor with no selection counts as nothing selected.

## Copy fails

The script first copies with the manager's `GM_setClipboard`. If that is not available or fails, it falls back to the browser's copy command. If both fail, a message says "Copy failed." Try again on an `https` page, and check that your manager allows clipboard access.

## No system notification arrives

- In ScriptCat, check that "Notify on notes from other tabs" is on.
- Notifications show only in other tabs, never in the tab you acted in.
- A notification needs a valid note in the change. Deletions never notify.
- Notifications are raised by changes to note keys that a tab already watches. A tab starts watching a new note's key when the broadcast signal for that note arrives. Edits such as pin or unpin of a watched note can notify.
- Your browser or operating system may block notifications from the userscript manager. Check its notification permission.

## The panel is in my way

Drag it by its header. The position is remembered across tabs and reloads. The panel is kept inside the window, so it cannot be lost off screen.

## A note looks cut off

Long text is clipped on the card. Copy, Copy all and Export JSON use the full text.

## Settings toggles are missing

The toggles use a ScriptCat-only feature. Under Tampermonkey and Violentmonkey they are not shown, and the defaults apply: notifications on, copy on capture off.

## Old or damaged notes

Every stored note is checked when read. A record without a string id, string text and a valid creation time is skipped, not shown. One bad record does not break the panel.

## Check the console

The script writes short diagnostic lines with the `[TabSync]` prefix to the browser console, such as `ready on example.com` and messages about failed subscriptions or settings. The lines use the debug level, so turn on verbose or debug messages in the console to see them. These help when you report a bug.

## Report a bug

Open an issue at <https://github.com/chirag127/x-tabsync-notes-userscript/issues>

Include:

- Your browser and userscript manager, with versions.
- The script version (1.2.1 or later).
- The steps to reproduce, and what you expected.
- Any `[TabSync]` lines from the browser console.
