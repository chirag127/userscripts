---
sidebar:
  label: FAQ
title: GitHub My Issues Button FAQ
description: Common questions about the GitHub My Issues Button userscript, answered from its source code.
---

# Frequently asked questions

## What page does the My issues link open?

It opens `https://github.com/issues`. That is GitHub's own page for every issue that involves your account. The script does not build its own search.

## Does the script need any permissions?

No. It uses `@grant none`, so it asks for no userscript manager APIs. It only changes the page.

## Does it collect or send my data?

No. It reads the page only to find the header. It stores nothing and makes no network requests. Your userscript manager may check `raw.githubusercontent.com` for updates. That is the manager, not the script.

## Which sites does it run on?

Only `https://github.com/*`. That is set by its `@match` line.

## Can I change the link text or address?

There is no settings screen. The id, address and label are the constants `ID`, `HREF` and `LABEL` at the top of the script. Editing them changes your local copy, and a later update may replace it.

## Why does the button look like GitHub's own links?

The script copies the first link in the header navigation. So the new link has the same classes and look as GitHub's own links.

## Will I get two My issues buttons after moving between pages?

No. Before adding the link, the script checks for an element with the id `chirag-my-issues-link`. If it exists, the script does nothing.

## Why does the link come back after GitHub changes pages?

A `MutationObserver` watches the whole page. On every change it runs the mount step again. If the link is gone, the script adds it back.

## Does the button have a keyboard shortcut?

No. The script removes the copied `data-hotkey` attribute, so the new link does not reuse a GitHub shortcut.

## Which userscript managers work?

The README names ScriptCat, Tampermonkey and Violentmonkey.

## How do I get updates?

Your userscript manager updates the script from the raw `main` branch. The `@updateURL` and `@downloadURL` lines point there.

## Why are there two .user.js files in the repository?

`gh-my-issues.user.js` is the file you install. `gh-my-issues-userscript.user.js` is an identical copy that the test file loads.
