---
sidebar:
  label: Troubleshooting
title: Captcha Auto-Bypass troubleshooting
description: Fix common problems with Captcha Auto-Bypass, read browser and manager notes, and report a bug.
---

## The pill says "still waiting — click it yourself"

The token did not arrive within about 90 seconds. The script has used up its retries. Solve the CAPTCHA by hand.

If it happens often on one site:

1. Check that the module for that CAPTCHA is on in the menu.
2. Reload the page to start a fresh set of attempts.
3. Report the site in a bug report (see the end of this page).

## Nothing happens on a site

1. Open the userscript manager menu on the page.
2. Check **Auto-bypass on &lt;site&gt;**. If it says OFF, choose it to turn it on.
3. Check the module toggle for that CAPTCHA, for example **reCAPTCHA: ON**.
4. Check that the script is enabled in your userscript manager.

## The menu items are missing

- The menu shows only on the top page, not inside provider frames.
- The AI solver items show only when the **AI text/grid solver** module is on and auto-bypass is on for the site.

## A Cloudflare "Just a moment" page keeps reloading or stays stuck

The script reloads a stuck page at most 3 times per 10 minutes for each site. After that it stops reloading. Wait 10 minutes, or open the page in a new tab, which starts a new session counter.

## "No AI key set — userscript menu → Set shared AI key"

The AI solver has no key. Choose **AI solver: set shared AI key…** and paste your OpenAI-compatible key.

## "AI solver failed: AI HTTP ..."

The AI endpoint returned an error status. Check:

- The key is correct and active.
- The endpoint is the base URL. The script adds `/chat/completions` to it.
- The model name exists on that service and accepts images.

The request uses the page's own `fetch`, not the userscript manager's request function. So the site you are on can affect whether the request goes through.

## "No reCAPTCHA grid found", "No text/math CAPTCHA found" or "No hCaptcha text challenge found"

The solver could not find the image or field it looks for on this page. The text solver looks for an input whose id or name contains `captcha` and an image whose src or alt contains `captcha`. If the page uses other names, the AI solver cannot find it.

## "No tiles matched"

The AI answer did not contain valid tile numbers. Try again, or try another vision model.

## "No 2captcha key set" or "2captcha error: ..."

Set the key with **AI solver: set 2captcha key…**. An error message after that comes from 2captcha itself.

## Auto-submit clicked too early or not at all

Auto-submit clicks the first submit button in the form that holds the token field, 250 ms after the token arrives. It skips a disabled button. Turn it off with **Auto-submit on &lt;site&gt;** if the form needs more input first.

## Browser and manager notes

- Supported managers named by the project: Tampermonkey, Violentmonkey and ScriptCat.
- ScriptCat shows the per-site switches as on and off inputs. Other managers show them as menu items with ON or OFF.
- On Firefox the script uses `cloneInto` to wrap page functions.
- The script runs at `document-start`. It needs this to hook `attachShadow` and event listeners before the widgets load.
- Debug messages go to the userscript manager log with the prefix `[captcha]`.

## Report a bug

Open an issue at [github.com/chirag127/captcha-auto-bypass-userscript/issues](https://github.com/chirag127/captcha-auto-bypass-userscript/issues).

Include:

- The site and the CAPTCHA type.
- Your browser and userscript manager, with versions.
- The script version (shown in your manager, for example 2.0.0).
- The text in the status pill.
- Any `[captcha]` lines from the userscript manager log.

Do not paste your API keys.
