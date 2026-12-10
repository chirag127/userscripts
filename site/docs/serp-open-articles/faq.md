---
sidebar:
  label: FAQ
title: SERP open all article results FAQ
description: Common questions about the SERP open all article results userscript, answered from its source code.
---

## Which search engines does it work on?

Google (`www.google.com/search`), Bing (`www.bing.com/search`), DuckDuckGo (`duckduckgo.com`), Brave Search (`search.brave.com/search`), Startpage (`www.startpage.com/do/search`) and Kagi (`kagi.com/search`). Other domains, such as Google country domains, are not matched.

## How does it decide what is an article?

It does not read the pages. It looks only at the URL of each result. It leaves out known video, social, shopping, maps and image-only sites. Everything else that passes the other checks counts as an article.

## Can I add or remove sites from the skip list?

Not through a setting. The skip list is the `SKIP_HOSTS` set and the `SKIP_PATH_PREFIXES` list near the top of the script. You would need to edit the script to change them.

## Why does the button show a higher number than the tabs that open?

The button shows every matching result on the page. A click opens at most `maxTabs` results, which is 10 by default. Only the first results, in page order, are opened.

## How do I open more than 10 tabs at once?

Set the `maxTabs` value in your userscript manager's storage editor for this script, for example to `20`. The value must be a number above 0. See the usage page for steps.

## Why does it ask me to confirm?

When 5 or more tabs would open, the script shows an "Open N tabs?" dialog first. This number is fixed in the code as `CONFIRM_THRESHOLD`. You can only change it by editing the script.

## Do the tabs open in the background?

Yes, when your userscript manager provides `GM_openInTab`. The script asks for an inactive tab placed next to the current one. If `GM_openInTab` is missing, it uses `window.open`, and the browser decides how the tab opens.

## Will the same article open twice?

Usually not. The script removes exact duplicate links. It also treats links with the same host and path as one page, ignoring `www.`, trailing slashes, the query string and the `#` fragment. Copies on a different host or path, such as AMP pages, are not merged.

## Does it open PDF results?

Yes. PDF links are not skipped, because they are usually articles.

## Why are links to the search engine itself not counted?

The script drops any result whose host matches the current search page's host. This removes internal links such as Google's related-search links.

## Does it collect or send my data?

No. It makes no network requests of its own and collects no personal data. It only reads the optional `maxTabs` value from your userscript manager. The only effect is opening the result pages you choose.

## Is there a keyboard shortcut?

No. The script has no keyboard shortcuts and no menu commands. Use the button in the top-right corner.
