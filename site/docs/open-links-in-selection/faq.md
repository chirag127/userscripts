---
sidebar:
  label: FAQ
title: FAQ
description: Common questions about Open all links in selection, answered from the source code.
---

## Does the script add a button to the page?

No. It adds nothing to the page. It only registers a command in your userscript manager menu, called "Open all links in selection".

## Which userscript managers work?

The README names Tampermonkey, Violentmonkey and ScriptCat. The script needs `GM_registerMenuCommand` to show its menu entry.

## Does it find addresses that are not clickable links?

Yes. It searches the selected text for addresses that start with `http://`, `https://` or `www.`. Addresses that start with `www.` open with `https://` added in front.

## Why did it skip some links?

It skips `javascript:`, `mailto:` and `tel:` links on purpose. Inside a textarea or text input, it only finds plain-text addresses, because real links cannot exist there.

## Why does it ask me to confirm?

When it finds 5 or more links, it asks "Open N tabs?". This is to prevent opening a flood of tabs by accident. The number is set by `CONFIRM_THRESHOLD` in the script.

## Can I change or turn off the confirm prompt?

There is no menu option for it. You can edit `CONFIRM_THRESHOLD` near the top of the script. A higher number means fewer prompts.

## Will the same link open twice?

No, if the address is exactly the same. The script collects addresses in a `Set`, which keeps each exact string once. Two different spellings of one address, for example with and without a trailing slash, count as two.

## Do the new tabs know which page opened them?

No. Each tab opens with `noopener` and `noreferrer`. The new page gets no link back to your page and no referrer.

## Does the script send or store my data?

No. It makes no network requests of its own and stores nothing. It reads the selection only when you run the command. Your browser then loads the sites you selected. Your manager checks GitHub for script updates.

## Is there a keyboard shortcut?

The script has no shortcut of its own. The menu entry has the access key `o`. The script also sets `window.__openLinksInSelection` as a fallback that a user-defined keybind can call.

## Does it work inside iframes?

The README says selections inside a cross-origin iframe are invisible to it.

## What permissions does it need, and why?

- `@match *://*/*`: the command must be available on any page where you select text.
- `GM_registerMenuCommand`: adds the menu entry, so the script does not need to put any controls on the page.
