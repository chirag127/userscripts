---
sidebar:
  label: FAQ
title: AI Chat Auto-continue FAQ
description: Answers to common questions about the AI chat auto-continue userscript, taken from its source code.
---

## Which sites does it work on?

ChatGPT (`chatgpt.com` and `chat.openai.com`), Claude (`claude.ai`) and Gemini (`gemini.google.com`). The script does not run on any other site.

## Which buttons does it click?

It clicks a `button` element, or an element with `role="button"`, whose whole text is "Continue", "Continue generating" or "Keep going". Letter case does not matter. The button must not be disabled and must have a visible size on screen.

## Does it read my chats?

No. It reads only button labels, to find the Continue button. It does not read or record chat content or personal data.

## Does it send any data?

No. The script makes no network requests. Your userscript manager may check GitHub for updates, but the script itself does not.

## What does it store?

One true/false value per site, under the key `enabled:<hostname>`. It is saved in your userscript manager's storage. Nothing else is stored.

## How do I turn it off for one site?

Open the userscript manager menu on that site. Click `Auto-continue: ON (<site>) — click to toggle`. The page reloads and the script stays off for that site until you turn it on again.

## Why does the page reload when I toggle it?

The script reloads the page after it saves the new setting. That way the menu item shows the new ON or OFF state.

## Can it click forever?

It clicks as long as a matching Continue button keeps showing up. It waits at least 3 seconds between clicks, so it cannot click in a fast loop. There is no other stop rule. If it clicks a button you do not want clicked, turn it off for that site.

## Why does it wait before clicking?

It waits 500 ms after a page change so the page can settle before it looks for the button.

## My chat site is not in English. Will it work?

Not as shipped. The label pattern matches English text only. Edit `CONTINUE_TEXT` at the top of the script to add the label your site uses.

## Can I change the delay or the cooldown?

Yes. Edit `CLICK_DELAY_MS` (default 500) and `COOLDOWN_MS` (default 3000) at the top of the script. Both are in milliseconds.

## Is the cooldown per chat?

No. The 3 second cooldown covers the whole browser tab, not each conversation.
