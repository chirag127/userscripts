---
sidebar:
  label: Usage
title: Install and use Bot Signal Spoofer
description: Step-by-step install, the per-site switch, every setting and how to check that the patches work.
---

## Install

1. Install a userscript manager. ScriptCat is recommended, because only ScriptCat shows the per-site menu switch.
2. Open the install link: [bot-signal-spoofer.user.js](https://raw.githubusercontent.com/chirag127/bot-signal-spoofer-userscript/main/bot-signal-spoofer.user.js).
3. Confirm the install in your userscript manager.

You can also find the script in the [userscripts catalog](https://chirag127.github.io/userscripts/).

## Use

There is nothing to start. After install, the script runs on every site at document-start. It is on by default.

Open any page. The patches apply before the page's own scripts run.

## Settings

The script has one setting: an on/off switch per site.

| Setting | Where | Default | Effect |
| --- | --- | --- | --- |
| Bot spoofing on `<site>` | ScriptCat menu | On | On: all patches apply on this site. Off: the script does nothing on this site. |

The setting is stored per hostname, under the key `on:<hostname>`. For example, `www.example.com` and `example.com` have separate settings.

### Turn spoofing off for one site

1. Open the site.
2. Open the ScriptCat menu for the page.
3. Find the switch "Bot spoofing on `<site>`". Its tooltip says "Hide automation signals on this site".
4. Turn it off.

The script saves the new value and reloads the page.

### Turn spoofing back on for a site

When a site is off, the script stops before it adds its menu entry. So the switch does not appear on that site any more.

To turn it back on, change or delete the stored value `on:<hostname>` in the userscript manager's storage for this script. Clearing the script's storage or uninstalling the script also resets it. The default is on.

### Other userscript managers

The menu switch uses `CAT_registerMenuInput`, which only ScriptCat provides. In other managers there is no menu entry, and the script stays on for every site.

## Keyboard shortcuts

There are none.

## Check that it works

1. Open a page with a bot check.
2. Open DevTools and go to the Console.
3. Run these checks:

```js
navigator.webdriver   // false
navigator.languages   // ['en-US', 'en']
navigator.language    // 'en-US'
```

In an automated browser that had no plugins, these also change:

```js
navigator.plugins.length   // 3
navigator.hardwareConcurrency   // 8 if it was missing or below 4
```

## Updates

The userscript manager checks for updates at the `@updateURL`, which points at the `main` branch on GitHub. The current version is 1.0.0.

## For developers

The script is one file with no build. Check its syntax with:

```sh
node --check bot-signal-spoofer.user.js
```

Healthy output: nothing printed, exit code 0.
