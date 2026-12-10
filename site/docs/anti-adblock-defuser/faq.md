---
sidebar:
  label: FAQ
title: Anti-Adblock Defuser FAQ
description: Common questions about Anti-Adblock Defuser, answered from its code.
---

## Do I need to whitelist the site in my adblocker?

No. That is the point of the script. It makes the detector think ads can run, and it removes the wall.

## Does it work in Tampermonkey or Violentmonkey?

The script runs in other managers too. But the per-site switch uses ScriptCat's `CAT_registerMenuInput`. In other managers there is no switch, and the script always runs on every site.

## How do I turn it off for one site?

In ScriptCat, open the menu on that site. Turn off **Defuse adblock walls on <site>**. The page reloads and the script stays off there.

## Why can't I see the switch on a site I turned off?

The script checks the switch first. If the site is off, it stops before it adds the menu. To turn the site back on, open the script's stored values in ScriptCat. Delete `on:<hostname>` or set it to `true`.

## Is the switch per domain or per hostname?

Per hostname. The key is `on:` plus `location.hostname`. So `www.example.com` and `example.com` have separate switches.

## Will it remove parts of the page that are not adblock walls?

It tries hard not to. An element must meet three tests before it is removed:

- Its id or class contains `adblock`, `ad-block`, `blockadblock` or `adblocker`.
- The first 400 characters of its text match `adblock`, `ad blocker`, `werbeblocker` or `bloqueur`.
- It is `position: fixed`, or wider than 40% of the window.

## Which languages does it detect?

The text check matches English (`adblock`, `ad blocker`), German (`werbeblocker`) and French (`bloqueur`). Walls in other languages are not removed unless their text also uses one of these words.

## Does it collect or send any data?

No. The script makes no network requests. It reads the hostname and page text only on your device. It stores one true or false value per site, and only when you change the switch.

## Does it slow pages down?

Sweeps are debounced at 150 ms. Many page changes in a row lead to one sweep. The script also runs only in the top frame, not in ad or embed iframes.

## Does it work on video player adblock checks?

No. Video players with their own adblock checks are not covered.

## What is the hidden `#ad-banner` element on the page?

It is the bait. Some detectors measure an ad element and report an adblocker when its size is 0. The script adds a 300 by 250 pixel element off screen, at -9999px, with `pointer-events: none`. You never see it or click it.

## Where is the changelog?

The repo has no changelog file. The current version is 1.0.0.
