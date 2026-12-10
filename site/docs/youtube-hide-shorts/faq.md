---
sidebar:
  label: FAQ
title: YouTube Hide Shorts FAQ
description: Common questions about the YouTube Hide Shorts userscript, answered from its code.
---

## Can I keep the redirect but still see Shorts shelves?

No. Hiding is always on. The only setting is the redirect. You can turn the redirect off, but the Shorts shelves, items, sidebar entry, tab and chip stay hidden.

## Can I see Shorts shelves again without uninstalling?

Not from the script's menu. You can disable the script in your userscript manager. That turns off both hiding and the redirect.

## Why does a Short open as a normal video?

The redirect is on by default. When you open `/shorts/<id>`, the script replaces the address with `/watch?v=<id>`. The video then plays in the normal player, with a timeline and playback speed.

## Will Back take me to the Shorts page?

No. The script uses `location.replace`, so the Shorts URL is not saved in your history.

## Are link parameters kept after the redirect?

Yes. Any query parameters on the Shorts URL are added after the video ID. For example, `/shorts/abc123?feature=share` becomes `/watch?v=abc123&feature=share`.

## I changed the setting but nothing happened. Why?

The change applies after a reload. The alert after you click the menu item says "Reload to apply." The menu label also updates only after a reload.

## Does it work when I click around YouTube without reloading?

Yes. YouTube changes pages without a full reload. The script runs its redirect check again on YouTube's `yt-navigate-finish` event and on the browser `popstate` event. The hiding rules are CSS, so they apply to new content as soon as it appears.

## Does it work on mobile YouTube?

The script runs on `m.youtube.com` as well as `www.youtube.com`. The redirect check and the hiding CSS run on both.

## Does it collect or send any data?

No. The script makes no network requests. It reads only the page path and query string. It stores one true or false setting, `yt-hide-shorts-redirect`, in your userscript manager's storage.

## Which browsers does it need?

Some hiding rules use the CSS `:has()` selector. That needs Chromium 105 or later, Firefox 121 or later, or Safari 15.4 or later.

## Which userscript managers are supported?

The README names Tampermonkey, Violentmonkey and Userscripts (Safari).

## Does it have keyboard shortcuts?

No. The only control is the menu item in your userscript manager.
