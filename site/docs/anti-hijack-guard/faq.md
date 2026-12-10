---
sidebar:
  label: FAQ
title: "Anti-hijack guard FAQ"
description: "Common questions about what the anti-hijack guard userscript does, what it stores, and where it does not help."
---

## Which userscript managers does it work with?

Tampermonkey, Violentmonkey and ScriptCat.

## Which sites does it run on?

All of them. The script uses `@match *://*/*`, so it runs on every page and every frame where the manager can inject it.

## How do I turn it off for one site?

Open the userscript manager menu and click `Anti-hijack: ON on <host> — click to toggle`. The page reloads and the script stays off on that site. Click the same entry again to turn it back on.

## Does turning it off on one site turn it off everywhere?

No. The setting is saved per hostname, under `disabled:<hostname>`. Other sites keep using the script.

## Are `example.com` and `www.example.com` the same site for the toggle?

No. The key uses `location.hostname`, which is the full hostname. Each hostname has its own setting.

## Why does the page reload when I toggle it?

The script decides at load time whether to add its listeners. Reloading lets it add or skip them cleanly.

## Does it collect or send any data?

No. It reads only the current hostname to build the setting key. It makes no network requests. Your manager may fetch updates from `raw.githubusercontent.com`, but that is the manager, not the script.

## What does it store?

One true or false value per site, and only after you click the toggle. It is kept in the manager's script storage until you remove the script or clear its storage.

## Why can I still not select text on some sites?

The site may block selection with CSS `user-select: none`. The script does not touch CSS. Add a per-site style override in a style extension such as Stylus.

## Does it stop the browser's own right-click menu or copy action?

No. It calls `stopImmediatePropagation()`, not `preventDefault()`. Page handlers never see the event, but the browser's default action still runs.

## Does it add its own hotkeys or on-page buttons?

No. Its only control is the entry in the userscript manager menu.

## Is there a build step or dependencies?

No. The whole script is one file, `anti-hijack-guard.user.js`.
