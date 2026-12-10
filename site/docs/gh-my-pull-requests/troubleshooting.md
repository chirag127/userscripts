---
sidebar:
  label: Troubleshooting
title: Troubleshoot GitHub My Pull Requests Button
description: Fixes for common problems with the GitHub My Pull Requests Button userscript, and how to report a bug.
---

## The button does not appear

- Check that the script is installed and enabled in your userscript manager.
- Check the address. The script runs only on `https://github.com/*`. It does not run on other hosts.
- Check GitHub's header. The script needs one of `.AppHeader-nav`, `nav[aria-label="Global"]` or `header nav`. If GitHub's page has none of these, the script does nothing and shows no error.
- Reload the page once after installing or updating the script.

## The button looks different from GitHub's other links

The script copies the first link in the header navigation. If that first link has a different style, the button gets that style too. If the header has no link to copy, the script creates a plain list item and link, which may look unstyled.

## The button appears in an odd place

The script adds the link to the navigation list if the navigation is a `ul`. Otherwise it uses the first `ul` inside the navigation. If there is none, it adds the link straight to the navigation element. A change in GitHub's header markup can move where the link lands.

## The button disappears after I navigate

The script watches the page and adds the link back when it is missing. If it stays missing, the header probably no longer matches any of the three selectors above. Please report it.

## I see two buttons

This should not happen. The script checks for the id `chirag-my-pull-requests-link` before adding a link. Check that you have not installed the script twice, for example once under each file name: `gh-my-pull-requests.user.js` and `gh-my-pull-requests-userscript.user.js`. Keep only `gh-my-pull-requests.user.js`.

## The script does not update

Updates come from the raw `main` file on GitHub through `@updateURL` and `@downloadURL`. Use your userscript manager's update check. You can also reinstall from the [script file](https://raw.githubusercontent.com/chirag127/gh-my-pull-requests-userscript/main/gh-my-pull-requests.user.js).

## Browser and platform notes

- Use a userscript manager such as ScriptCat, Tampermonkey or Violentmonkey.
- The script uses `@grant none`, so it does not depend on any manager-specific APIs.

## Developer notes

- `node --check gh-my-pull-requests.user.js` checks syntax only, not live behavior.
- `node --test navigation.test.cjs` currently reports 34 failures out of 47 tests. The tests target the older v1.0.6 logic, not the current v1.0.0 script. This is a known issue, not a sign of a broken install.

## Report a bug

Open an issue at [github.com/chirag127/gh-my-pull-requests-userscript/issues](https://github.com/chirag127/gh-my-pull-requests-userscript/issues).

Include:

- Your browser and userscript manager, with versions.
- The GitHub page address where the problem happens.
- What you expected and what you saw.
- The script version shown in your userscript manager.
