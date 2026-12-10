---
sidebar:
  label: FAQ
title: URL Cleaner FAQ
description: Common questions about what URL Cleaner removes, keeps and stores.
---

## Which parameters does it remove?

It removes 34 names: `utm_source`, `utm_medium`, `utm_campaign`, `utm_term`, `utm_content`, `fbclid`, `gclid`, `mc_eid`, `mc_cid`, `mkt_tok`, `igshid`, `si`, `ref`, `ref_src`, `rss_source`, `_ga`, `ncid`, `cmpid`, `uid`, `affiliate`, `partner_id`, `vero_id`, `zenid`, `yclid`, `dclid`, `msclkid`, `twclid`, `li_fat_id`, `soc_src`, `soc_trk`, `__hstc`, `__hssc`, `__hsfp` and `hsCtaTracking`.

## Does case matter?

No. The script compares names in lowercase. `UTM_SOURCE`, `Utm_Source` and `utm_source` are all removed.

## What does it keep?

It keeps the path, the fragment after `#`, and every query parameter that is not on the list.

## Does cleaning the address bar reload the page?

No. It uses `history.replaceState`. The URL changes in place, with no reload and no navigation.

## Why did my copied YouTube link change?

YouTube share links use `?si=`, and `si` is on the list. The script removes it from copied links too. If you need `si` kept, turn off "Clean copied URLs".

## Can I turn it off for just one site?

No. Both toggles are global. They apply to every site and stay set until you change them.

## Why does the page reload when I click a toggle?

The script reads its settings once, when the page starts to load. The reload applies the new setting right away.

## Does it clean text that only contains a URL somewhere inside?

No. On copy or cut, the trimmed selection must start with `http://` or `https://` and parse as a URL. Other text is left unchanged.

## Does it send my URLs anywhere?

No. The script makes no network requests. It stores only two on/off settings, and no URLs or selections.

## Does it remove tracking tags from the part after `#`?

No. It only removes query parameters. The fragment is kept as it is.

## Does it have keyboard shortcuts?

No. You control it from the userscript manager menu.

## There are two script files. Which one should I install?

Install `url-cleaner.user.js`. It is the main file. `web-url-cleaner-userscript.user.js` is a byte-identical legacy copy. Since version 0.1.1 both files update from `url-cleaner.user.js`, so older installs move to the main file on their next update.
