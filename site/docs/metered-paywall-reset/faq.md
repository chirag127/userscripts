---
sidebar:
  label: FAQ
title: Metered Paywall Reset FAQ
description: Common questions about Metered Paywall Reset, answered from its source code.
---

## Does it send my data anywhere?

No data goes to the developer. The script has `@grant none` and runs with the page's own origin.

Three actions reach the network, and only on click:

- 2 · AMP fetches the same site's AMP URLs, with cookies left out.
- 2 · AMP may open the `amp.` host in a new tab.
- 3 · Archive fallback opens archive.ph and web.archive.org, which sends them the article URL.

Your userscript manager may also check GitHub for updates.

## Does it change the page I am reading?

No. The reader is an overlay on top of the page. It does not rewrite the page. Close it with Escape or the Close button.

The script does add a hidden panel, a small chip, a style block and a `data-mpr-booted` attribute.

## Why is there a lock chip on every page?

The script matches every site, because it is a general news tool. The chip shows the shortcut in its tooltip. In version 1.0.0 the chip has no click action. Press Alt+P to open the panel.

## Why does 1 · Read articleBody say there is no articleBody?

The page has no JSON-LD article node with an `articleBody` over 200 characters. Many publishers removed that field. Try 2 · AMP or 3 · Archive fallback.

## Which JSON-LD types does it accept?

Any node whose `@type` matches `NewsArticle`, `ReportageNewsArticle`, `AnalysisNewsArticle`, `OpinionNewsArticle`, `BlogPosting` or `Article`, without regard to case. It also looks inside `@graph` lists and arrays.

## Why does Reset meter not remove the paywall?

Some sites keep the counter in an HttpOnly cookie. JavaScript cannot read or delete those. Other sites use names that do not match the pattern.

Try Clear all site data. If that fails too, use the browser's own option to clear the site's cookies.

## Which cookies and keys does Reset meter delete?

Only names that match this case-insensitive pattern:

```text
paywall|meter|regwall|piano|tinypass|poool|subscri|article.?count|article.?view|views?|visited|premium|gate|p13n|wall
```

It checks cookies, `localStorage` and `sessionStorage`. Then it reloads the page.

## Will Clear all site data sign me out?

It can. It deletes every cookie and storage key that JavaScript can see for the site. That may include sign-in or preference data that is not HttpOnly. Reset meter is the safer first step.

## Is the AMP text complete?

Not always. AMP pages may be partial or cut short. The reader shows exactly what the copy holds.

## Why does the archive open three tabs?

It opens archive.today newest, the Wayback Machine and an archive.today search, so you can pick whichever has a snapshot. Snapshots can be old or missing for new articles.

## Can I change what it matches?

There are no settings. You can edit the constants `ARTICLE_TYPES`, `PAYWALL_RE` and `BODY_SELECTORS` at the top of the script and bump `@version`.

## Does it work inside frames?

No. The script has `@noframes`, so it runs only in the top-level page.
