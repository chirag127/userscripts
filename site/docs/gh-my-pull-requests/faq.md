---
sidebar:
  label: FAQ
title: GitHub My Pull Requests Button FAQ
description: Common questions about the GitHub My Pull Requests Button userscript, answered from its code.
---

## Where does the button go?

It opens `https://github.com/pulls`. This is GitHub's own page for the pull requests that involve your account.

## Where does the button appear?

At the end of GitHub's top navigation in the global header. The script looks for `.AppHeader-nav`, then `nav[aria-label="Global"]`, then `header nav`, and adds the link to the list inside the first one it finds.

## Why does the button look like GitHub's own links?

The script copies the first link in GitHub's header and reuses it. It changes only the target, text, tooltip and id, and removes a few attributes. The copy keeps GitHub's styling.

## Will I ever see two buttons?

No. The link always has the id `chirag-my-pull-requests-link`. Before adding a link, the script checks for that id and stops if it exists.

## Does the button stay when I move between GitHub pages?

Yes. A `MutationObserver` watches the page. When GitHub changes the page without a full reload, the script adds the link again if it is missing.

## Can I change the label or the link target?

There are no settings. The id, target URL and label are constants at the top of the script. Editing them means editing the script file yourself.

## Does it have a keyboard shortcut?

No. The script removes any `data-hotkey` attribute it copies from the template link.

## Does it collect or send any data?

No. It reads no user content, stores nothing and makes no network requests. Your userscript manager fetches updates from `raw.githubusercontent.com`, but the script does not.

## What permissions does it need?

None. It uses `@grant none`. It only runs on `https://github.com/*`.

## Which userscript managers are supported?

The project names ScriptCat, Tampermonkey and Violentmonkey.

## How does it update?

The `@updateURL` and `@downloadURL` headers point at the raw file on the `main` branch. Your manager checks there for new versions.

## Why are there two script files in the repository?

The script was renamed from `gh-my-pull-requests-userscript.user.js` to `gh-my-pull-requests.user.js`. The old name is kept as an identical copy. Install `gh-my-pull-requests.user.js`.
