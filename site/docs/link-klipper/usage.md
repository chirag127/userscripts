---
sidebar:
  label: Usage
title: Install and use Link Klipper
description: Step-by-step install, every command and setting, the hotkey, the CSV format and examples for the Link Klipper userscript.
---

## Install

1. Install a userscript manager: Tampermonkey, Violentmonkey or ScriptCat.
2. Open the install link: [link-klipper.user.js](https://raw.githubusercontent.com/chirag127/link-klipper-userscript/main/link-klipper.user.js).
3. Confirm the install in your userscript manager.
4. Open any web page.
5. Press Ctrl+Shift+K (Cmd+Shift+K on Mac), or use the script's commands in the manager menu.

Updates arrive on their own through the script's `@updateURL`.

More scripts are listed in the [userscripts catalog](https://chirag127.github.io/userscripts/).

## Hotkey

| Keys | Action |
| --- | --- |
| Ctrl+Shift+K (Windows, Linux) | Extract all links and download the CSV |
| Cmd+Shift+K (Mac) | Extract all links and download the CSV |

The hotkey does nothing while focus is in an `input`, a `textarea` or an editable area (`contenteditable`). This keeps Ctrl+Shift+K working in web code editors.

When the hotkey fires, the script stops the page from handling the same keys.

## Menu commands

Open your userscript manager's menu and find this script. The commands are:

| Command | What it does |
| --- | --- |
| Link Klipper: extract all → download CSV | Saves every link on the page as a CSV file. Access key: `k`. |
| Link Klipper: extract all → copy URLs to clipboard | Copies the same links as plain URLs, one per line. |
| Link Klipper: extract from selection → copy URLs | Copies only the links inside your selected part of the page. |
| Link Klipper: capture images: ON/OFF — click to toggle | Turns capture of standalone `<img src>` URLs on or off. |
| Link Klipper: filter mailto/tel/js: ON/OFF — click to toggle | Turns the special-URL filter on or off. |

Toggles are kept in memory only. They reset when you reload the page. The menu label does not change after a click; the toast tells you the new value.

## Settings

All settings are in the `SETTINGS` object at the top of the script.

| Setting | Default | Effect | How to change |
| --- | --- | --- | --- |
| `captureImages` | `true` | Collects `<img src>` URLs that are not inside a link. | Menu toggle or edit the script |
| `captureBgImages` | `false` | Collects CSS `background-image: url(...)` URLs. Slow on big pages, because it checks the style of every element. | Edit the script only |
| `filterSpecial` | `false` | Drops `javascript:`, `mailto:`, `tel:` and `#` URLs. Off by default to match the upstream extension. | Menu toggle or edit the script |
| `dedupe` | `true` | Drops a row when the same URL with the same type was already added. | Edit the script only |

## Extract links from a selection

1. Select text on the page that covers the block you want, for example one article.
2. Open the manager menu.
3. Pick "Link Klipper: extract from selection → copy URLs".
4. Paste the URLs where you need them.

The script finds the closest element that holds your whole selection. It then takes every link inside that element. So you may get a few more links than the ones you highlighted.

## CSV format

The file name is `links_<hostname>_<timestamp>.csv`, for example `links_example.com_2026-12-07_10-00-00.csv`. Characters other than letters, digits, dots, dashes and underscores in the host name become `_`. If there is no host name, the name uses `page`.

Example content:

```csv
url,text,title,type,hostname
https://example.com/about,About us,,link,example.com
https://example.com/img/logo.png,,Site logo,image,example.com
mailto:hi@example.com,Contact,,mailto,
```

| Column | Content |
| --- | --- |
| `url` | The full, resolved URL. |
| `text` | The link's visible text, trimmed, with whitespace collapsed, at most 500 characters. Empty for image rows. |
| `title` | The link's `title` attribute, or the `alt` text of the wrapped image. For a standalone image: its `alt`, then its `title`. |
| `type` | `link`, `image-link` (a link that wraps an image), `image` (a standalone image), `mailto`, `tel`, `javascript` or `anchor` (hash only). |
| `hostname` | The host name parsed from the URL. Useful for grouping in a spreadsheet. |

Values that contain a comma, a quote or a line break are wrapped in quotes. Quotes inside a value are doubled (RFC 4180 style).

A UTF-8 BOM is added only when the script uses the browser download fallback. The `GM_download` path does not add one.

## Messages you will see

| Message | Meaning |
| --- | --- |
| `Downloaded 42 links → links_example.com_...csv` | The CSV was saved. |
| `Copied 42 URLs to clipboard` | All URLs are on the clipboard. |
| `Copied 5 URLs from selection` | Selection URLs are on the clipboard. |
| `captureImages = false` | A toggle changed. |
| `No links found on this page` | Nothing matched. |
| `No text selected — select text first` | Selection mode needs a selection. |
| `No links in selection` | The selected block had no links. |
| `Clipboard write failed` | All three copy methods failed. |

## Devtools helpers

The script exposes `window.__linkKlipper` for your own keybindings or scripts:

| Name | What it does |
| --- | --- |
| `csv()` | Extract all and download the CSV. |
| `copy()` | Extract all and copy the URLs. |
| `copyFromSelection()` | Copy URLs from the current selection. |
| `collect(root)` | Return the rows as an array. `root` defaults to `document`. |
| `settings` | The live `SETTINGS` object. |

Example: `window.__linkKlipper.collect().length` returns the number of rows.

## Check the script

There is no test suite. You can check the syntax with Node:

```sh
node --check link-klipper.user.js && echo SYNTAX_OK
```

Healthy output: `SYNTAX_OK`.
