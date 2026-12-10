---
sidebar:
  label: FAQ
title: Bot Signal Spoofer FAQ
description: Answers to common questions about Bot Signal Spoofer, taken from the script's code.
---

## Does it solve CAPTCHAs?

No. It only hides automation signals. It uses no solver API, paid service or API key.

## Will it get me past every anti-bot check?

No. It is cosmetic only. It does not change the TLS or JS fingerprint, and it does not fix a bad IP reputation. It also does not patch `Function.prototype.toString` on the wrapped native functions, so sites that hash native functions can still spot it.

## Does it change values in a normal, non-automated browser?

Mostly no. The plugin, chrome object and hardware patches apply only when a value is missing or low. Two patches always apply: `navigator.webdriver` becomes `false`, and the language values become `en-US`. The notification permission query and the WebGL vendor and renderer patches also apply everywhere.

## Why are my browser languages now English?

The script always sets `navigator.languages` to `['en-US', 'en']` and `navigator.language` to `en-US`. If a site needs your real languages, turn the script off for that site.

## Which WebGL values does it change?

Only the unmasked vendor (parameter 37445) and unmasked renderer (parameter 37446). They return `Intel Inc.` and `Intel Iris OpenGL Engine`. All other WebGL parameters pass through. Both WebGL 1 and WebGL 2 are patched.

## Does it work in iframes?

No. It runs in the top frame only. Content inside iframes is not patched.

## Which userscript manager should I use?

ScriptCat is recommended. The per-site menu switch uses `CAT_registerMenuInput`, which only ScriptCat provides. In other managers the patches still run, but there is no menu switch.

## How do I turn it off for one site?

In ScriptCat, use the menu switch "Bot spoofing on `<site>`". The script saves the setting and reloads the page.

## Does it collect or send any data?

No. It reads only the page hostname, to find its own setting. It makes no network requests. The only thing it stores is one on/off value per site in the userscript manager's storage.

## Why does it run on every site?

An anti-bot check can run on any site. The script matches `*://*/*` so the signals are hidden wherever a check may run.

## Why does it run at document-start?

Page scripts can read browser values as soon as they load. Running at document-start lets the script patch the values first.

## Where do patch errors go?

To the userscript manager log, with a `[botspoof]` prefix. Errors are logged for the plugins, permissions and WebGL patches.
