---
sidebar:
  label: Usage
title: Captcha Auto-Bypass usage
description: Install Captcha Auto-Bypass, use its menu, and learn what every module, switch and AI solver setting does.
---

## Install

1. Install a userscript manager: Tampermonkey, Violentmonkey or ScriptCat.
2. Open the script file and confirm the install:
   [captcha-auto-bypass.user.js](https://raw.githubusercontent.com/chirag127/captcha-auto-bypass-userscript/main/captcha-auto-bypass.user.js).
3. Optional: browse the [userscript catalog](https://chirag127.github.io/userscripts/).

Updates come from the same raw file on the `main` branch. Your userscript manager checks it for you.

## Basic use

1. Open a page with a CAPTCHA.
2. Do nothing. The script finds the widget and works on it.
3. Watch the status pill in the bottom right corner. It shows the module name and "waiting".
4. When the token arrives, the pill turns green, says "solved" and closes after 4 seconds.
5. If the token does not arrive in about 90 seconds, the pill says "still waiting — click it yourself". Solve it by hand.

## The menu

Open your userscript manager menu on the page. The menu shows only on the top page. Each change saves at once and reloads the page.

### Per-site switches

These apply only to the site you are on (keyed by hostname).

| Menu item | Default | Effect |
| --- | --- | --- |
| Auto-bypass on &lt;site&gt; | ON | Turns the whole script on or off for this site. When off, no module runs and the AI solver menu items are hidden. |
| Auto-submit on &lt;site&gt; | OFF | After the token arrives, clicks the form's submit button 250 ms later, if the button is not disabled. |

In ScriptCat these show as on and off inputs. In other managers they show as menu items with ON or OFF in the label.

### Module toggles

These apply to every site.

| Menu item | Default | Effect |
| --- | --- | --- |
| Cloudflare Turnstile | ON | Clicks the Turnstile checkbox, calls `turnstile.execute()` up to 8 times, and reloads stuck "Just a moment" pages. |
| reCAPTCHA | ON | Ticks `#recaptcha-anchor` in the anchor frame and calls `grecaptcha.execute()` up to 6 times. |
| hCaptcha | ON | Ticks `#checkbox` in the frame and calls `hcaptcha.execute()` up to 6 times. |
| Arkose FunCaptcha | ON | Presses Begin, Verify, Start or Continue in the frame and fires token change events on the page. |
| GeeTest slider | ON | Opens the GeeTest widget if needed and drags the slider to the end of the track. |
| AI text/grid solver | ON | Shows the AI solver menu actions below. It does not solve anything on its own unless auto-solve is on. |

### AI solver actions

These show when the AI text/grid solver module is on and auto-bypass is on for the site.

| Menu item | Effect |
| --- | --- |
| AI solver: solve CAPTCHA now | Picks the right solver for the page: reCAPTCHA grid, hCaptcha text, or text/math. |
| AI solver: solve reCAPTCHA grid | Sends the grid image and the page title to the AI, clicks the matching tiles, then presses Verify. |
| AI solver: solve text/math CAPTCHA | Finds a CAPTCHA image and its input field, asks the AI to read it, and fills the field. |
| AI solver: solve hCaptcha text | Finds an hCaptcha text challenge, asks the AI to read it, and fills the field. |
| AI solver: relay to 2captcha | Sends the page sitekey to 2captcha with your key and shows the task ID in the pill. |
| AI solver: auto-solve ON/OFF | Default OFF. When on, the script checks every 1.5 seconds for a grid or text CAPTCHA and tries each one once. |
| AI solver: set shared AI key… | Asks for your OpenAI-compatible API key. |
| AI solver: set AI endpoint… | Asks for the endpoint. Default `https://api.openai.com/v1`. |
| AI solver: set AI model… | Asks for the model name. Default `gpt-4o-mini`. |
| AI solver: set 2captcha key… | Asks for your 2captcha API key. |

## Set up the AI solver

1. Open the menu and choose **AI solver: set shared AI key…**. Paste your OpenAI-compatible key.
2. Optional: choose **AI solver: set AI endpoint…** to use another OpenAI-compatible service. The script calls `<endpoint>/chat/completions`.
3. Optional: choose **AI solver: set AI model…**. The model must accept images.
4. On a page with a CAPTCHA, choose **AI solver: solve CAPTCHA now**.
5. Optional: turn on **AI solver: auto-solve** to run it without the menu.

For 2captcha, choose **AI solver: set 2captcha key…** and then **AI solver: relay to 2captcha**.

## Where settings are stored

| Key | Store | Meaning |
| --- | --- | --- |
| `mod:<module>` | Userscript manager | Module toggle. Modules: `turnstile`, `recaptcha`, `hcaptcha`, `funcaptcha`, `geetest`, `aiSolver`. Default ON. |
| `on:<site>` | Userscript manager | Auto-bypass for a site. Default ON. |
| `submit:<site>` | Userscript manager | Auto-submit for a site. Default OFF. |
| `tsb:reload:<site>` | Page sessionStorage | Reload counter for stuck Cloudflare pages. |
| `captcha-solver` | Page localStorage | AI options: `autoSolve`, `aiKey`, `aiEndpoint`, `aiModel`, `twoCaptchaKey`. |
| `shared-ai-key`, `shared-ai-endpoint`, `shared-ai-model` | Page localStorage | Shared AI settings. Used when the matching value in `captcha-solver` is empty. |

The localStorage keys belong to the site you are on. That site's scripts and other userscripts can read them.

## Keyboard shortcuts

The script has no keyboard shortcuts. Use the userscript manager menu.

## Examples

- **Turn off the script on one site.** Open the menu on that site and choose **Auto-bypass on &lt;site&gt;**. The page reloads with the script off there.
- **Submit a login form once the CAPTCHA passes.** Open the menu on that site and turn on **Auto-submit on &lt;site&gt;**.
- **Stop GeeTest dragging everywhere.** Open the menu and choose **GeeTest slider: ON**. It switches to OFF and the page reloads.
- **Use a local OpenAI-compatible server.** Set the endpoint to its base URL, for example one that ends in `/v1`, and set a vision model name.

## For developers

There is no build step. To run the tests:

```sh
pnpm install && pnpm test
```

`pnpm test` runs `node --test tests/`. The tests load the script into jsdom.
