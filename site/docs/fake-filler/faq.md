---
sidebar:
  label: FAQ
title: Fake Filler FAQ
description: Answers to common questions about the Fake Filler userscript.
---

## Does Fake Filler send my data anywhere?

No. The script makes no fetch, XMLHttpRequest or GM_xmlhttpRequest calls. It also stores nothing. Your userscript manager may check raw.githubusercontent.com for updates.

## Why does Ctrl+Shift+F do nothing?

The hotkey is ignored while focus is in an input, textarea, select or contenteditable element. This keeps the shortcut from being taken over while you type. Click the page background first, or use the menu entry "Fill forms with fake data".

## Does it work with React, Vue or Angular forms?

It is built for them. Values are set with the browser's native `value` setter, and then `input` and `change` events are fired. This is how those frameworks detect the change.

## Will it overwrite values I already typed?

Yes. Every field that is not skipped gets a new value.

## Why was a field not filled?

The script skips disabled, readonly and hidden fields, and fields that are not rendered on the page. It also skips submit, button, reset, file and image inputs. A select with no enabled option that has a value is skipped too.

## Why is the count in the toast higher than the fields I see change?

The count adds up a few things. Every checkbox counts, even if it was left unchecked. Every visible radio button counts. Then each radio group adds one more when a radio in it is checked.

## Can I change the names, words or email domains?

Yes, but there is no settings screen. Edit the constants `FIRST`, `LAST`, `WORDS` and `DOMAINS` at the top of `fake-filler.user.js` in your userscript manager.

## Are the emails safe to submit?

The domains are `example.com`, `test.dev`, `sample.org` and `mail.test`. The project picks reserved test domains such as example.com for this purpose.

## Does it respect min and max on number fields?

Yes for number and range inputs. It picks a whole number between `min` and `max`, with defaults of 0 and 100. It does not read `step`. Date and time fields do not read `min` or `max`.

## Does it fill contenteditable editors?

No. It fills only `input`, `textarea` and `select` elements.

## Does it work on every site?

The script matches `*://*/*`, so it loads on any http or https page. It fills fields in the current document only.

## How do I update it?

Your userscript manager updates it through the `@updateURL` in the metadata block. You can also reinstall from the [install link](https://raw.githubusercontent.com/chirag127/fake-filler-userscript/main/fake-filler.user.js).
