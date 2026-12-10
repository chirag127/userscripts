---
sidebar:
  label: FAQ
title: Link Klipper FAQ
description: Common questions about the Link Klipper userscript, answered from its code and README.
---

## Does Link Klipper send my data anywhere?

No. The script makes no network requests and has no telemetry or analytics. It reads the page only when you start an action. The CSV goes to your downloads folder and the URL list goes to your clipboard.

Your userscript manager checks GitHub for script updates. That is the manager's work, not the script's.

## Does it run on every page?

It loads on every page (`*://*/*`), but it does nothing until you press the hotkey, pick a menu command or call a devtools helper.

## Why does the hotkey not work in a text box?

On purpose. The script skips the hotkey when focus is in an `input`, a `textarea` or an editable area. This avoids breaking Ctrl+Shift+K in web editors. Click outside the field and try again.

## Why do my toggle settings go back after a reload?

Settings are kept in memory only. The script does not use `GM_setValue`, `localStorage` or cookies. To change a default for good, edit the `SETTINGS` object at the top of the script.

## Why does the menu still say ON after I turned a toggle off?

The menu label is set once when the page loads and does not refresh. The toast after your click shows the real value, for example `captureImages = false`.

## How do I get only the links from one part of a page?

Select text that covers that block. Then pick "Link Klipper: extract from selection → copy URLs" in the manager menu. The script takes every link inside the closest element that holds your whole selection. It may include a few links next to your highlight.

## Can I download a CSV of only the selected links?

Not from the menu. Selection mode copies URLs to the clipboard only.

## Can it capture CSS background images?

Yes, but it is off by default because it is slow on big pages. Set `captureBgImages: true` in the `SETTINGS` object. There is no menu toggle for it.

## How do I remove mailto, tel and javascript links?

Pick "Link Klipper: filter mailto/tel/js: ON/OFF — click to toggle" in the menu. When the filter is on, `javascript:`, `mailto:`, `tel:` and `#` URLs are dropped.

## Why does the same URL appear twice?

Duplicate removal compares the URL and the type together. The same URL with two different types, for example as a `link` and as an `image`, is kept as two rows.

## Is there a hover-to-pick mode like the Chrome extension?

No. It was skipped on purpose. Selection mode covers most of the same need. If you want it, open an issue on the [GitHub repository](https://github.com/chirag127/link-klipper-userscript/issues).

## Which userscript managers work?

Tampermonkey, Violentmonkey and ScriptCat. Greasemonkey 4 and later is only partly supported, because the script uses `GM_*` functions and not `GM.*`.
