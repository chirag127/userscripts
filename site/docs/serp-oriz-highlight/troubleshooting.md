---
sidebar:
  label: Troubleshooting
title: Troubleshooting
description: Fixes for common problems with the SERP oriz highlight userscript, and how to report a bug.
---

## No stars appear at all

Check these causes in order.

1. **The script is not running.** Make sure the userscript manager is on and the script is enabled.
2. **The page is not supported.** The script runs only on `www.google.com/search`, `www.google.co.in/search`, `duckduckgo.com` and `www.bing.com/search`. Other Google domains, such as `google.co.uk`, are not matched.
3. **The directory did not download.** With no cache and a failed download, the script adds no stars. Open the browser console and look for this warning:

   ```text
   [oriz-highlight] fetch failed, no cache:
   ```

   The download fails on a network error, a timeout after 8 seconds, a status other than 200, or a file that is not valid JSON. Check that you can open `https://links.oriz.in/search-index.json` in the browser.
4. **Cross-origin request was blocked.** The script needs permission to contact `links.oriz.in`. If your manager asks to allow this connection, allow it.
5. **None of the results are listed.** Stars only appear for sites in the links.oriz.in directory. Search for a site you know is listed to test.

## Stars stopped appearing on one engine

The script finds results with fixed CSS selectors, such as `div.g` and `div[data-hveid]` on Google, `article[data-testid="result"]` on DuckDuckGo and `li.b_algo` on Bing. If the engine changes its page markup, these selectors may stop matching. Report a bug with the engine name and the date.

## A site I expect is not starred

- Matching is by hostname. A leading `www.` is removed and case does not matter.
- A subdomain of a listed site matches, but a parent of a listed subdomain does not. For example, a listed `docs.example.com` does not mark `example.com`.
- The directory may have changed since your cache was saved. The cache refreshes after 24 hours.

## New directory entries do not show yet

The script keeps the directory for 24 hours before it downloads it again. To refresh sooner, clear the script's stored values in your userscript manager, or reinstall the script. The stored keys are `oriz_links_cache_v1` and `oriz_links_cache_ts`.

## The tooltip does not open

The tooltip opens on mouse hover over the star. It has no keyboard or tap trigger in the code. The star also has a plain title text, "oriz.in recommended — hover for detail", which the browser shows on hover.

## Stars appear late

The script starts at `document-idle` and waits another 250 ms, and it must load the directory before it marks results. On the first visit, or after the cache expires, this includes the download time. Results that load later are marked when the page changes.

## Browser and platform notes

- The script works with userscript managers that offer either the `GM_*` or the `GM.*` API. The install guide names ScriptCat, Tampermonkey and Violentmonkey.
- The `@connect links.oriz.in` line limits cross-origin requests to that host. The README notes that Tampermonkey enforces it.

## Report a bug

Open an issue at [github.com/chirag127/serp-oriz-highlight-userscript/issues](https://github.com/chirag127/serp-oriz-highlight-userscript/issues).

Include:

- The search engine and its URL domain.
- Your browser and userscript manager, with versions.
- The script version (shown in your manager; the current version is 0.1.0).
- Any console messages that start with `[oriz-highlight]`.
- A result that should have a star, and its hostname.
