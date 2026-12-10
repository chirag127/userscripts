---
sidebar:
  label: FAQ
title: FAQ
description: Common questions about Auto-reject cookie banners.
---

## Which cookie banners does it support?

It has selectors for OneTrust, Cookiebot, TrustArc, Osano and Didomi. It also tries generic matches: a button id that contains "reject", an `aria-label` that contains "reject" or "decline", and buttons or links whose text is "Reject all", "Decline all", "Only necessary" or "Reject non-essential".

## Does it click "accept"?

No. Every selector and text pattern targets reject, decline or "only necessary" buttons. There is no accept pattern in the code.

## Which userscript managers work?

The project names Tampermonkey, Violentmonkey and ScriptCat.

## How do I turn it off?

Open your userscript manager's menu and click `Auto-reject: ON — click to toggle`. The page reloads and the script stops clicking. You can also disable the script in the manager.

## Can I turn it off for one site only?

Not from the script. The on and off switch applies to all sites. The script runs on every page through `@match *://*/*`.

## How long does it keep looking for a banner?

About 5 seconds. It tries once right away, then every 500 ms up to 10 more times. That is 11 attempts in total.

## Why did nothing happen on a site?

The banner may use a button that does not match any selector or text pattern. It may sit inside a shadow root, which the script does not search. Or it may appear after the 5 second window. See the troubleshooting page.

## How do I see what it clicked?

Turn on `Log hits to console` in the manager menu. The script then writes lines such as `[auto-reject-cookies] clicked selector ...` or `clicked text ...` to the browser console.

## Does it collect or send my data?

No. The script code makes no network requests. It reads page elements only in memory to find a button. It stores two settings, `enabled` and `logHits`, in your userscript manager's storage on your device. Your manager checks GitHub for updates.

## How does it update?

The manager checks the `@updateURL` on GitHub. It updates only when the `@version` number goes up. The current version is `0.1.0`.

## Can it click more than once on a page?

Yes, in one case. A success on the first, immediate attempt does not stop the timer. A later attempt may click again if a match is still visible.

## Does it work inside iframes?

Likely, but it depends on your manager. The script has no `@noframes`, so the manager may run it in each frame. Each frame scans only its own document. The script cannot reach from one frame into another.
