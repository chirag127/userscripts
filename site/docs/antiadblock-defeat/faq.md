---
sidebar:
  label: FAQ
title: Anti-AdBlock Defeat FAQ
description: Common questions about the Anti-AdBlock Defeat userscript, answered from its source code.
---

## Do I still need an adblocker?

Yes. This script does not block ads. It only hides the warnings that sites show when they detect an adblocker.

## Is it safe to use on every site?

It runs on every http and https page by design. The repository warns that it defeats a site's ad-based business model and is against most sites' terms of service. A site that detects it may block you or serve degraded content. You use it at your own risk.

## Where is the settings button?

There is none on the page. The script adds no floating button or panel. Right-click anywhere on the page to open its menu.

## Why did my normal right-click menu disappear?

While the script is on for a site, it takes over the right-click event and shows its own menu instead. To get the browser menu back on that site, right-click and choose the first row, `On <site>: ON`. It switches the script off for that site (the `enabled` setting) and reloads the page.

## How do I turn a site back on?

On a site you switched off, a normal right-click shows the browser menu. Hold Alt and right-click to open the script menu, then choose `On <site>: OFF` to turn it back on.

## I changed a setting, but nothing happened. Why?

Settings apply on the next page load. Reload the page after you change one.

## Does the "All sites" toggle do anything?

Not in version 1.1.0. The toggle is saved, but the scope check always returns true. The script runs on every site either way.

## Are my settings shared across sites?

No. Settings are saved in each site's own `localStorage` under the key `antiadblock-defeat`. Each site origin keeps its own copy.

## Does the script collect or send my data?

No. It reads no personal data, form input, cookies or history. It makes no network requests. It only changes the page DOM and stores its own settings. Your userscript manager checks GitHub for updates on its own.

## Will it overwrite a site's own `adblock` variable?

No. It only sets a bait name when that name is still undefined on `window`.

## Why does it need `@grant none`?

The bait globals must exist in the page's own `window` scope, where the site's check looks for them. A sandboxed script could not place them there.

## Does it work inside iframes?

No. The script uses `@noframes`, so it runs only in the top-level page.

## How do I know it is running?

Open the browser console. You should see `[Anti-AdBlock Defeat] planted bait globals + fake ad elements`. In the console, `typeof window.adblock` should return `"function"`.
