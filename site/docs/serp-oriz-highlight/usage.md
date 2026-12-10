---
sidebar:
  label: Usage
title: Usage
description: How to install and use the SERP oriz highlight userscript, with every setting explained.
---

## Install

1. Install a userscript manager. Supported managers are [ScriptCat](https://scriptcat.org/), [Tampermonkey](https://www.tampermonkey.net/) and [Violentmonkey](https://violentmonkey.github.io/).
2. Open the raw script: [serp-oriz-highlight.user.js](https://raw.githubusercontent.com/chirag127/serp-oriz-highlight-userscript/main/serp-oriz-highlight.user.js).
3. Confirm the install prompt in your userscript manager.

You can also install it from the catalog at [chirag127.github.io/userscripts](https://chirag127.github.io/userscripts/) or [userscripts-f41.pages.dev](https://userscripts-f41.pages.dev).

The manager updates the script from the same raw URL, which is set in `@updateURL`.

## Use

1. Open a search page on one of these sites:
   - Google: `https://www.google.com/search` or `https://www.google.co.in/search`
   - DuckDuckGo: `https://duckduckgo.com/`
   - Bing: `https://www.bing.com/search`
2. Search for something. On the first visit, the script downloads the directory from links.oriz.in.
3. Look for a gold star after the title of a result. A star means the site is in the links.oriz.in directory.
4. Move the mouse over the star. A tooltip shows the site name, tier, review or reason, and the stack pick flag.
5. To read more, click the links.oriz.in link in the tooltip. It opens the site's directory page in a new tab.

As you scroll and more results load, the script checks them too.

## Supported engines

| Engine | URL pattern | Result rows the script reads |
| --- | --- | --- |
| Google | `www.google.com/search*`, `www.google.co.in/search*` | `div.g`, `div[data-hveid]` |
| DuckDuckGo | `duckduckgo.com/*` | `article[data-testid="result"]`, `li[data-layout="organic"]` |
| Bing | `www.bing.com/search*` | `li.b_algo` |

## Settings

There is no settings screen and no userscript menu command. The only settings are constants at the top of the script file.

| Constant | Default | Effect |
| --- | --- | --- |
| `DATA_URL` | `https://links.oriz.in/search-index.json` | The directory file the script downloads. |
| `CACHE_KEY` | `oriz_links_cache_v1` | The storage key for the cached directory. |
| `CACHE_AGE_KEY` | `oriz_links_cache_ts` | The storage key for the time of the last download. |
| `CACHE_TTL_MS` | 24 hours | How long the cache counts as fresh before a new download. |
| `GOLD` | `#ffb700` | Color of the star, tooltip border, site name and tooltip link. |
| `BLUSH` | `#ff8a95` | Background of the tier chip. |
| `NAVY` | `#0a1929` | Tooltip background and tier chip text. |
| `CREAM` | `#f5efe0` | Tooltip text color. |

If you change `DATA_URL` to another host, the `@connect links.oriz.in` line also limits which hosts the script may contact.

## Data the script stores

- `oriz_links_cache_v1`: the downloaded directory JSON.
- `oriz_links_cache_ts`: the time of that download.

Both are kept in the userscript manager's storage. On the page, the script also sets `data-oriz-scanned` and `data-oriz-marked` attributes on result elements. These are not saved.

## Keyboard shortcuts

The script has no keyboard shortcuts.

## Examples

- You search Bing for a developer tool that is listed on links.oriz.in. A gold star appears after the result title. Hovering it shows the tool's name, a tier chip such as `FREE`, and the directory's review.
- A result points to `app.example.com`, and the directory lists `example.com`. The result gets a star, because subdomains of a listed host match.
- A result points to `www.example.com`. The `www.` is removed before matching, so it matches a listed `example.com`.

## Check the script file

There is no build step. To check the script syntax, run this in the repository folder:

```sh
node --check serp-oriz-highlight.user.js && echo SYNTAX_OK
```

Healthy output:

```text
SYNTAX_OK
```
