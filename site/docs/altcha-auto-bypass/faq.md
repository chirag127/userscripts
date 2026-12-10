---
sidebar:
  label: FAQ
title: ALTCHA Auto-Bypass FAQ
description: Common questions about the ALTCHA Proof-of-Work Auto-Bypass userscript, answered from its code.
---

## Does it use a paid solver or an API key?

No. The script uses no solver API, no paid service and no API key. ALTCHA's proof-of-work runs in your browser. The script only starts it by calling the widget's `verify()` method and clicking its checkbox.

## Does it send my data anywhere?

The script itself makes no network requests. It reads only the page hostname and the ALTCHA elements on the page. The site's own ALTCHA code may contact the site's challenge or verification endpoint, just as it would after a manual click. Your userscript manager may check `raw.githubusercontent.com` for updates.

## What does it store?

One true or false value per site, under the key `on:<hostname>`. It is saved only when you change the menu switch. It stays until you change it, clear the script's storage or uninstall the script.

## Why does it run on every website?

ALTCHA widgets can appear on any site. So the script matches every URL. On pages without an `<altcha-widget>`, it does nothing.

## How do I turn it off for one site?

Open the ScriptCat menu on that site and turn off "Auto-bypass on `<hostname>`". The page reloads, and the script stops acting on that site. The switch is on by default.

## I do not use ScriptCat. Can I still use it?

Yes, if your manager supports `unsafeWindow`, `GM_getValue`, `GM_setValue` and `GM_log`. The menu switch needs ScriptCat's `CAT_registerMenuInput`. Without it, no switch appears, and the script stays on for every site. To stop it, disable the script in your manager.

## How long does it keep trying?

Up to 12 tries per page load. The first try is 600 ms after the page is ready. Later tries are 2 s apart. It stops early once a token appears or no widget is left.

## Does it work when the widget appears after the page loads?

Yes. A MutationObserver watches the page. When a widget appears, the retry loop starts. The loop runs only once per page load, though.

## Does it solve image challenges?

No. If the server hands out an image challenge variant, a person still has to solve it.

## Does it work in iframes?

No. The script runs in the top frame only. A widget inside an iframe is not handled.

## Does it submit the form for me?

No. The code only starts the proof-of-work and checks for the token. It does not submit forms.

## Does it have keyboard shortcuts?

No. The only control is the per-site switch in the ScriptCat menu.
