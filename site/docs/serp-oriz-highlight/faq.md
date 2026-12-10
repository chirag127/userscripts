---
sidebar:
  label: FAQ
title: FAQ
description: Common questions about the SERP oriz highlight userscript, answered from its code.
---

## What does the gold star mean?

The result's site is listed in the curated directory at links.oriz.in. Hover the star to see why it was picked.

## Which search engines does it work on?

Google (`www.google.com` and `www.google.co.in`), DuckDuckGo and Bing. Other engines and other Google country domains are not in the script's `@match` list.

## Does it send my searches anywhere?

No. The script only reads result links on the page, locally, to compare their hostnames with the directory. Its only network request is a GET to `https://links.oriz.in/search-index.json`. It has no analytics or telemetry.

## How often does it contact links.oriz.in?

At most once every 24 hours while the cache is fresh. If there is no cache and the download keeps failing, it tries again on each supported page load.

## What do the tier and stack pick labels mean?

The tier comes from the directory entry, such as free, signup or freemium. `★ stack pick` appears when the entry has `stack_match` set, which marks a site that matches the directory author's stack.

## Why does a subdomain get a star when only the main domain is listed?

The script matches the exact host first. Then it checks whether the result host ends with `.` plus a listed host. So `docs.example.com` matches a listed `example.com`.

## Does a listed subdomain also mark the main domain?

No. Matching only goes from a subdomain up to a listed parent. A listed `docs.example.com` does not mark results on `example.com`.

## Is there a settings page or menu?

No. There is no settings screen and no userscript menu command. The settings are constants at the top of the script, such as `DATA_URL` and `CACHE_TTL_MS`.

## Does it work when I am offline?

Yes, if it has a cached copy of the directory. When a download fails, it uses the old cache. With no cache at all, it shows no stars.

## Which userscript managers are supported?

The install guide names ScriptCat, Tampermonkey and Violentmonkey. The code supports both the `GM_*` and the `GM.*` userscript APIs.

## Does it need other libraries?

No. It is one plain userscript file, with no dependencies and no build step.

## Can it support another search engine?

Each engine is one entry in the `ADAPTERS` array in the source. An entry has a hostname pattern, a CSS selector for result rows, a way to read the result URL, and a way to find the title link. The README welcomes pull requests.
