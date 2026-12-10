---
sidebar:
  label: FAQ
title: Copy email links FAQ
description: Common questions about the Copy email links userscript, answered from its source code.
---

## Can I still open my mail client for a link?

Yes. Hold Ctrl, Cmd, Shift or Alt while you click. The script then does nothing, and the browser handles the `mailto:` link as normal.

## Why is the subject not copied?

By default the `Strip ?subject/?body` setting is ON. It removes everything from the first `?`, so only the bare address is copied. Turn the setting OFF in the userscript manager menu to copy the subject and body too.

## Does the copied text include `mailto:`?

No. The script always removes the `mailto:` prefix, even when `Strip ?subject/?body` is OFF.

## What happens with a link to several people?

The script copies the address part as written. A link like `mailto:a@example.com,b@example.com` copies `a@example.com,b@example.com`.

## Can I turn off the toast?

Yes. Choose `Toast on copy` in the userscript manager menu to switch it OFF. The address is still copied. Only the on-page message is hidden.

## Can I change the toast colors?

You can pick dark or light with the `Theme` entry in the menu. Dark is the default. There are no other color options.

## Why does the page reload when I change a setting?

Each toggle saves the new value and reloads the page. This updates the menu labels and makes the new value take effect on your next click.

## Does it copy email addresses that are not links?

No. It acts only on clicks inside an `<a>` element whose `href` starts with `mailto:`. Plain text addresses are not affected.

## Does it work when the link has an icon or styled text inside it?

Yes. The script finds the nearest enclosing `mailto:` link from the element you clicked. A click on a `<span>` or `<img>` inside the link still counts.

## Does it send my data anywhere?

No. The script makes no network requests and has no telemetry or analytics. It reads a link's address only when you click it. It saves only its three settings in the userscript manager's storage, not any email address. Your userscript manager fetches updates from `raw.githubusercontent.com`.

## Which browsers and managers are supported?

The README lists Tampermonkey (Chrome, Edge, Firefox, Safari), Violentmonkey (Chrome, Firefox) and ScriptCat (Chrome, Edge). Greasemonkey 4 and later is not supported as is, because it uses `GM.*` functions instead of `GM_*`.

## How do updates work?

The script's `@updateURL` and `@downloadURL` point to the file on the `main` branch of the GitHub repo. Your userscript manager checks that URL and installs new versions.
