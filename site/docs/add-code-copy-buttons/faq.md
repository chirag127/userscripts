---
sidebar:
  label: FAQ
title: Add Code Copy Buttons FAQ
description: Answers to common questions about the Add Code Copy Buttons userscript.
---

## Which sites does it work on?

It runs on every http and https page (`@match *://*/*`). It adds a button to any block that matches `pre code`, `pre.prettyprint` or `div.highlight pre`.

## Which userscript managers does it support?

The project names Tampermonkey, Violentmonkey and ScriptCat.

## What exactly gets copied?

The script copies the block's `innerText`. That is the text as the page shows it. It does not trim or change the text.

## Why did line numbers end up in my copied code?

Some sites put line numbers inside the `<code>` element. The script copies all of `innerText`, so those numbers are copied too. The script has no syntax-aware trimming.

## Why does a code block have no copy button?

The script only knows three patterns: `pre code`, `pre.prettyprint` and `div.highlight pre`. Blocks with other markup are skipped. An example is a `<div class="codehilite">` with no `<pre>` inside. You can add your own selector to `SELECTOR` in the script.

## Does it work on pages that load content later?

Yes. A `MutationObserver` watches the page. When new code blocks appear, the script adds buttons to them. This covers single-page apps, documentation sites, the GitHub file view and Discourse.

## Will I ever see two buttons on one block?

No. The script marks each block with `data-ccb-injected` after it adds a button. It skips blocks that already have the mark.

## How do I turn it off?

Open your userscript manager menu and click `Copy buttons: ON — click to toggle`. The page reloads and the script stops adding buttons. Click the entry again to turn it back on.

## Can I turn it off for one site only?

The script's own switch applies to all sites. It has no per-site setting.

## Does it change how pages look?

It adds a small button. If a code block has the default `static` position, the script sets it to `relative` so the button can sit in the corner. If the block already has its own position, the script leaves it alone.

## Does it send my data anywhere?

No. The script makes no network requests. It stores one on/off setting in your userscript manager. Your userscript manager checks for updates at raw.githubusercontent.com.

## Why does it use GM_setClipboard?

The script copies through the userscript manager's `GM_setClipboard` function, not the page's clipboard API. The project notes this choice in its design decisions.

## Does it have keyboard shortcuts?

No. You copy by clicking the button.

## How does it stay up to date?

The script's `@updateURL` points to the file on GitHub. Your userscript manager checks it and installs new versions.
