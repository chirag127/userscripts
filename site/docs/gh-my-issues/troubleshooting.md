---
sidebar:
  label: Troubleshooting
title: Troubleshoot GitHub My Issues Button
description: Likely problems with the GitHub My Issues Button userscript, their fixes, and how to report a bug.
---

# Troubleshooting

## The My issues link does not appear

- Check that the script is installed and turned on in your userscript manager.
- Check that you are on a `https://github.com/*` page. The script runs on no other host.
- The script looks for `.AppHeader-nav`, then `nav[aria-label="Global"]`, then `header nav`. If GitHub's header has none of these, the script adds nothing. Report it as a bug.
- The script does not add its link if another element already uses the id `chirag-my-issues-link`. Turn off any other script that might use that id.

## The link looks highlighted or styled oddly

The link is a copy of the first link in the header. The script removes only `data-hotkey`, `aria-current`, `data-selected-links` and `data-ga-click` from the copy. Other classes stay. If the first header link has a "selected" look, the copy may have it too. Report it with a screenshot.

## The link shows extra content next to the label

The script copies the whole list item of the first header link. It replaces only the link's text. Other parts of that list item stay in the copy. Report it with a screenshot.

## The link disappears and does not come back

The script adds the link again on every page change. If an element with the id `chirag-my-issues-link` is still on the page, for example a broken leftover, the script will not add a new one. Reload the page.

## The link opens the wrong page

The script always sets the address to `https://github.com/issues`. If your link goes elsewhere, check that you have the current version (1.0.0 or later) and that no other script changes it.

## Updates do not arrive

The update address is the raw `main` file. Run a manual update check in your userscript manager, or reinstall from `https://raw.githubusercontent.com/chirag127/gh-my-issues-userscript/main/gh-my-issues.user.js`.

## The repository tests fail

`node --test navigation.test.cjs` reported 34 tests, 13 pass and 21 fail on 2026-12-07. The tests expect repair and cleanup behavior that version 1.0.0 does not have. This is known. `node --check gh-my-issues.user.js` checks syntax only.

## Browser and platform notes

- The README names ScriptCat, Tampermonkey and Violentmonkey as supported managers.
- The script uses no manager APIs (`@grant none`), so it does not depend on manager-specific features.

## Report a bug

Open an issue at `https://github.com/chirag127/gh-my-issues-userscript/issues`.

Include:

- Your browser and userscript manager, with versions.
- The script version from your manager.
- The GitHub page address where the problem happens.
- A screenshot of the header.
