---
sidebar:
  label: FAQ
title: FAQ
description: Common questions about AWS WAF Captcha Auto-Bypass, answered from the code.
---

## Is it free? Does it need an API key?

Yes, it is free. It uses no solver API, no paid service and no API key. It only fires pointer events on the button in your own browser.

## Does it send my data anywhere?

No. The script makes no network requests. It reads the frame's hostname and `location.ancestorOrigins` to name the site switch. It reads the page to find the button and the header text. The AWS WAF challenge page still talks to AWS as it normally does.

## Can it solve the picture puzzle?

No. If AWS shows a picture puzzle, the hold only opens it. The script logs a note that a human is needed. You must solve the puzzle yourself.

## Why does it keep pressing after the challenge passed?

The script never checks whether the challenge passed or a token appeared. It runs all 6 tries in every frame where it starts.

## How many times does it try, and for how long?

It makes at most 6 tries per page load. A new try starts every 2.5 seconds. Each hold lasts a random 2.8 to 3.6 seconds. All tries start by about 12.5 seconds, and every hold ends by about 20 seconds.

## Which userscript managers work?

ScriptCat is the main target and is needed for the on/off menu. Other managers that support `GM_getValue` and `GM_setValue` should run the script, but without the menu.

## How do I turn it off for one site?

Open the site's top page. In the ScriptCat menu, turn off "Auto-bypass on <site>". The page reloads.

## I turned a site off. How do I turn it back on?

The menu entry disappears once a site is off. Open the script's storage in ScriptCat. Set `on:<site>` to `true`, or delete the key.

## Is it on for every site by default?

Yes. The switch is on for every site until you turn it off. The script matches all pages, but it only presses inside the AWS WAF captcha frame or in a child frame that has a hold button. In the top page it only adds the menu.

## Does it have keyboard shortcuts?

No.

## Does it add buttons or panels to the page?

No. Its only control is the ScriptCat menu entry.

## Where can I see what it did?

Look in the browser console for lines that start with `[tsb]`, or in the userscript manager log for lines that start with `[awswaf]`. In Chrome and Edge, turn on the console's Verbose level to see them.
