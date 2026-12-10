---
sidebar:
  label: FAQ
title: Region & Geo Unlock FAQ
description: Common questions about the Region & Geo Unlock userscript, answered from its code.
---

## Will this unlock Netflix or Disney+ in another country?

Usually not. Netflix and Disney+ gate most catalogs on your source IP address. The script writes their region cookie, but it also shows a warning that a proxy for the target country is the real fix. The Netflix note says `nv_geo` is a catalog hint, not an unlock.

## Why do Dry run and Apply say "Pick a region first." when United States is shown?

United States is only the first item on the list. No region is selected until the list fires a change event. Pick another region, then pick United States again.

## Why does the globe chip not appear on my site?

The chip shows only on hosts in the `KNOWN` table and their subdomains. Those are `netflix.com`, `spotify.com`, `amazon.com`, `bbc.co.uk`, `disneyplus.com` and `vimeo.com`. On any other site, press Alt+G to open the panel.

## Can I add a new site from the panel?

No. The panel has no way to add an entry. Edit the `KNOWN` table at the top of `region-select.user.js`, then bump `@version`. On a site with no entry, Dry run and Apply only tell you this.

## Why does Amazon always get en_US, and BBC always get uk?

Their entries use fixed values. Amazon writes `en_US` to `i18n-prefs` and `glow-locale`. BBC writes `uk` to `editionid`. Your region choice does not change these. Only `amazon.com` is in the table, not other Amazon domains.

## Why does Reset say "Nothing to reset yet." after Apply?

The saved values live in page memory. Most entries reload the page 1 second after Apply, and the reload clears that memory. Reset only works in the same page session as Apply. On `bbc.co.uk`, Apply does not reload, so Reset works there.

## Does Reset undo everything Apply did?

No. Reset does not bring back the `localStorage` and `sessionStorage` keys that Apply removed. Also, Reset deletes new cookies only on the hostname and `.` plus the hostname. A cookie Apply wrote on the parent domain, such as `netflix.com` when you were on `www.netflix.com`, stays.

## What does the "verify" tag mean?

The exact cookie name was not re-confirmed when the script was built. The values are best effort. Every current entry has this tag.

## What does "gate signal detected" mean?

The first 6,000 characters of the page text contain region-gate wording. Examples are "not available in your country", "geo-restricted" and "region locked". It is a hint only. It does not change what Apply does.

## How long do the cookies last?

The cookies Apply writes expire after 30 days. They can go sooner if you click Reset, clear them, or the site clears them.

## Does the script send my data anywhere?

No. It makes no network requests. It reads the cookies in its table, the start of the page text and the storage key names, all on the current page. Your browser then sends the new cookies to the site they belong to, which is the point of the tool. Your userscript manager, not the script, fetches updates.

## Does it run inside iframes?

No. It uses `@noframes`, so it runs only in the top-level page.
