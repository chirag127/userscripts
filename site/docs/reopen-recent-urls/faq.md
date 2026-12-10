---
sidebar:
  label: FAQ
title: Reopen recent URLs FAQ
description: Common questions about the Reopen recent URLs userscript, answered from its source code.
---

## How many URLs does it keep?

It keeps 30. When a new page is added, the oldest entry drops off. The limit is the `MAX` constant at the top of the script.

## When is a page added to the list?

When you leave it. The script records the page on the `beforeunload` and `pagehide` events. These fire when you close the tab, navigate away or refresh.

## Why is the page I am on now not in the list?

A page is added only when you leave it. The current page appears after you close it, navigate away or refresh it.

## Will the same page show up many times?

No. Before adding a page, the script removes any older entry with the same URL. The most recent visit wins. The match is on the exact URL, so URLs that differ in their query or hash are separate entries.

## Does the list survive a browser restart?

Yes. The list is saved with `GM_setValue` in your userscript manager's storage.

## Does it sync to my other devices?

No. The script stores the list locally in your userscript manager. It does not sync it across devices.

## Does it send my browsing history anywhere?

No. The script makes no network requests. `GM_openInTab` only opens the URL you click.

## Is there a button on the page?

No. The overlay opens only from the userscript manager menu, with `Show recent URLs`. The script adds no on-page launcher.

## How do I clear the list?

Open the userscript manager menu and choose `Clear recent URLs`. If the overlay is open, it redraws with the empty list.

## Where does a reopened page open?

In a new tab, and that tab becomes active. The script calls `GM_openInTab(url, { active: true, insert: true })`. The overlay closes after the click.

## What shows as the title if a page has none?

The URL. The script uses `document.title`, and falls back to the URL when the title is empty.

## Which pages are skipped?

Empty URLs and URLs that start with `about:` or `chrome:`. Userscripts cannot run on those pages anyway.

## Which userscript managers does it support?

The install notes name Tampermonkey, Violentmonkey and ScriptCat.
