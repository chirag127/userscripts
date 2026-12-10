---
sidebar:
  label: FAQ
title: FAQ
description: Common questions about the SERP Toggle site:reddit.com button userscript.
---

## Which search engines does it support?

Google on `www.google.com/search`, DuckDuckGo on `duckduckgo.com`, and Bing on `www.bing.com/search`.

## Does it work on google.co.uk, google.de or other country domains?

No. The script only matches `www.google.com`. Country Google domains are not supported.

## Why does the page reload when I click the button?

The script sets a new page address with the edited query. It does not try to rewrite results in place, because search engines do not handle that well.

## Why do I not see the button?

The button only appears when the page address has a search query in its `q` parameter. Check also that you are on a supported domain and that the script is enabled in your userscript manager.

## The button says `+ reddit` but my query already has the filter. Why?

The label and colour are set once, when the button is created. If the search engine changed the query without a full reload, the label can be out of date. Reload the page to fix the label. A click always uses the current query.

The label also stays `+ reddit` if the filter is not surrounded by spaces or the query edges, such as `(site:reddit.com)` or `site:reddit.com/r/x`.

## Can I filter on a different site, such as Stack Overflow?

Not through a setting. You can edit the `SITE` constant in the script. The script escapes only the first dot in that value, so sites with more dots may not match exactly.

## Can I move the button?

Yes, by editing the `style` object in the `button()` function of the script. By default it is fixed in the top right corner.

## Is there a keyboard shortcut?

The script has no shortcut of its own. It adds a userscript manager menu command named **Toggle site:reddit.com** for keyboard users.

## Does it collect or send any data?

No. It reads the `q` parameter of the current page only. It stores nothing and makes no network requests of its own. A click only sends you to the same search engine with the edited query.

## What permissions does it need?

Only `GM_registerMenuCommand`, for the menu entry. It also runs on the three matched search page addresses.

## Does it update itself?

Yes. The script lists update and download addresses on the GitHub repository. Your userscript manager uses them to install new versions.

## What license is it under?

MIT.
