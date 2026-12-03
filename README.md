# userscripts

> A curated collection of small, single-purpose browser userscripts — with a searchable install catalog.

[![License: MIT](https://img.shields.io/github/license/chirag127/userscripts?style=flat-square)](./LICENSE)
[![GitHub stars](https://img.shields.io/github/stars/chirag127/userscripts?style=flat-square)](https://github.com/chirag127/userscripts)
[![Last commit](https://img.shields.io/github/last-commit/chirag127/userscripts?style=flat-square)](https://github.com/chirag127/userscripts/commits/main)
[![JavaScript](https://img.shields.io/badge/JavaScript-userscripts-f7df1e?style=flat-square)](https://github.com/chirag127/userscripts)
[![Deploy](https://img.shields.io/github/actions/workflow/status/chirag127/userscripts/deploy.yml?style=flat-square&label=deploy)](https://github.com/chirag127/userscripts/actions/workflows/deploy.yml)

## What it is / why it exists

This repo collects browser userscripts for YouTube, X, GitHub, and other sites, plus an auto-generated, searchable **install catalog**. Run them with Tampermonkey, Violentmonkey, or ScriptCat. Some scripts connect to external services; each script's metadata and README describe its permissions and setup.

## Links

- **Live catalog:** [userscripts.oriz.in](https://userscripts.oriz.in) — searchable install index (Cloudflare Pages)
- **Repo:** https://github.com/chirag127/userscripts
- Each script lives in [`scripts/<name>/<name>.user.js`](./scripts/) with its own `README.md`

⭐ **If this is useful, please star the repo — it helps others find it.**

## How it works

```mermaid
flowchart LR
    A[scripts/<name>/<name>.user.js] --> V[validate-userscripts.mjs<br/>metadata checks]
    V --> B[build-catalog.mjs]
    B --> C[dist/ static catalog]
    C --> D[Cloudflare Pages<br/>userscripts.oriz.in]
    D --> E[Click install]
    E --> F[raw.githubusercontent.com/.../*.user.js]
    F --> G[Tampermonkey / Violentmonkey<br/>installs + auto-updates]
```

## Features

- **Atomic scripts** — one behavior per file; compose the ones you want
- **Searchable catalog** — the live site indexes every script's name, target site, and description
- **One-click install** — each catalog entry links to the raw `.user.js`; your manager auto-updates from `main`
- **Metadata validation** — `validate-userscripts.mjs` enforces well-formed `==UserScript==` headers before deploy
- **Auto-generated README table** — the catalog below is built, not hand-maintained
- **Per-script permissions** — inspect metadata and source before choosing what to install

## Tech stack

- **Vanilla JavaScript** userscripts (Tampermonkey / Violentmonkey / ScriptCat metadata format)
- **Node.js** build scripts (ESM), **pnpm** package manager
- **Cloudflare Pages** hosting (`wrangler`, output dir `dist/`), custom domain `userscripts.oriz.in`
- **GitHub Actions** for validate → build → deploy

## Repo structure

```
scripts/
├── <name>/
│   ├── <name>.user.js          # the userscript itself
│   └── README.md               # per-script docs
├── build-catalog.mjs           # generates the catalog site + README table into dist/
└── validate-userscripts.mjs    # metadata header validation
wrangler.toml                   # Cloudflare Pages config (pages_build_output_dir = dist)
package.json                    # scripts: validate, build, lint
```

## Install a userscript

1. Install a userscript manager: [ScriptCat](https://scriptcat.org/), [Tampermonkey](https://www.tampermonkey.net/), or [Violentmonkey](https://violentmonkey.github.io/)
2. Open [userscripts.oriz.in](https://userscripts.oriz.in) (or the table below) and click **install** next to any script
3. Your manager prompts to install and will auto-update it from this repo

## Build / deploy (for contributors)

```bash
pnpm install
pnpm run validate     # checks every userscript's metadata header
pnpm run build        # builds the catalog site into dist/
pnpm run lint         # metadata validation, tests, and build-script syntax
```

Pushing to `main` runs `.github/workflows/deploy.yml`, which validates, builds the catalog, and deploys `dist/` to Cloudflare Pages.

## Part of the oriz family

One of ~80 small, single-purpose products in the **oriz** family. See the rest at [blog.oriz.in](https://blog.oriz.in).

## Cost

Hosting is **$0 on the Cloudflare Pages free tier**. The scripts themselves are free and run locally in your browser.

## Contributing

Add a folder under `scripts/<name>/` with a `<name>.user.js` (valid `==UserScript==` header) and a `README.md`. Run `pnpm run validate` before opening a PR — the catalog and this table regenerate automatically on deploy.

## Status / roadmap

This is the canonical maintained repository for Chirag's userscripts. Standalone repositories are historical sources. Import provenance and unavailable checkouts are recorded in [the migration manifest](./docs/migration-manifest.json).

**New:** [X — Not interested quick button](./scripts/x-not-interested/) adds a sad-face shortcut beside each post's More menu.

**Stable and growing.** New atomic scripts are added regularly. Conventional commits are the changelog — see [the commit history](https://github.com/chirag127/userscripts/commits/main).

## License

Repository code uses MIT — see [`LICENSE`](./LICENSE). Imported scripts and libraries retain their individual license notices.

## Author

Chirag Singhal · [chirag@oriz.in](mailto:chirag@oriz.in)

---

## Catalog

<!-- Generated by scripts/build-catalog.mjs. -->

| Userscript | Site | What it does | Install |
|---|---|---|---|
| [Add copy buttons to &lt;pre&gt;&lt;code&gt; blocks](./scripts/add-code-copy-buttons/) | any page | Inject a small &quot;copy&quot; button on every code block so you can grab the snippet without hand-selecting. One click copies innerText; button flashes &quot;copied&quot; for 1s. | [install](https://raw.githubusercontent.com/chirag127/userscripts/main/scripts/add-code-copy-buttons/add-code-copy-buttons.user.js) |
| [AI chat — Auto-continue truncated responses](./scripts/ai-chat-auto-continue/) | chatgpt.com, chat.openai.com, claude.ai, gemini.google.com | Auto-clicks the &quot;Continue&quot; button on ChatGPT / Claude / Gemini when a response is cut off by output-token limits, so long generations complete unattended. | [install](https://raw.githubusercontent.com/chirag127/userscripts/main/scripts/ai-chat-auto-continue/ai-chat-auto-continue.user.js) |
| [ALTCHA Proof-of-Work Auto-Bypass](./scripts/altcha-auto-bypass/) | any page | Clicks the ALTCHA checkbox inside its shadow root and calls widget.verify() so the local proof-of-work runs without you. ScriptCat switch, on by default, no solver API. | [install](https://raw.githubusercontent.com/chirag127/userscripts/main/scripts/altcha-auto-bypass/altcha-auto-bypass.user.js) |
| [Arkose FunCaptcha Auto-Start](./scripts/funcaptcha-auto-bypass/) | any page, arkoselabs.com | Clicks through Arkose FunCaptcha&#39;s &quot;Begin&quot;/verify screens and fires the token change event. Image-rotation puzzles still need a human. ScriptCat switch, on by default, no solver API. | [install](https://raw.githubusercontent.com/chirag127/userscripts/main/scripts/funcaptcha-auto-bypass/funcaptcha-auto-bypass.user.js) |
| [Auto-reject cookie banners](./scripts/auto-reject-cookies/) | any page | Auto-click the &quot;reject all&quot; button on cookie consent banners (OneTrust, Cookiebot, TrustArc, Osano, Didomi + generic fallbacks). Why: opt-out is the sane default; manual clicks per site are noise. | [install](https://raw.githubusercontent.com/chirag127/userscripts/main/scripts/auto-reject-cookies/auto-reject-cookies.user.js) |
| [AWS WAF Captcha Auto-Bypass](./scripts/awswaf-auto-bypass/) | any page, captcha.awswaf.com | Performs the AWS WAF &quot;press and hold&quot; gesture inside the captcha frame with pointer events, retrying until the token appears. ScriptCat switch, on by default, no solver API. | [install](https://raw.githubusercontent.com/chirag127/userscripts/main/scripts/awswaf-auto-bypass/awswaf-auto-bypass.user.js) |
| [Bot Signal Spoofer](./scripts/bot-signal-spoofer/) | any page | Makes an automated browser look human to anti-bot scripts: clears navigator.webdriver, fakes plugins/mimeTypes, chrome runtime, hardware and WebGL strings, and answers permissions.query. ScriptCat switch, on by default. | [install](https://raw.githubusercontent.com/chirag127/userscripts/main/scripts/bot-signal-spoofer/bot-signal-spoofer.user.js) |
| [Captcha Autopilot (Turnstile + reCAPTCHA + hCaptcha)](./scripts/captcha-autopilot/) | any page, challenges.cloudflare.com, google.com, recaptcha.net, newassets.hcaptcha.com, hcaptcha.com | One script for the three common checkboxes: Cloudflare Turnstile, reCAPTCHA v2 and hCaptcha. Ticks them with fake-trusted pointer events in their frames, calls execute() for invisible widgets, fires token change events. ScriptCat switches, on by default. | [install](https://raw.githubusercontent.com/chirag127/userscripts/main/scripts/captcha-autopilot/captcha-autopilot.user.js) |
| [CAPTCHA Solver](./scripts/captcha-solver/) | recaptcha.net, google.com, gstatic.com, hcaptcha.com, h_captcha_challenge_*, any page | Solves text / math / image-grid CAPTCHAs via a free OpenAI-compatible AI vision endpoint you configure ONCE (shared across all your scripts). Solves hCaptcha text, reCAPTCHA v2 image grids. Falls back to 2captcha. No UI floater — settings open from the right-click context menu only. | [install](https://raw.githubusercontent.com/chirag127/userscripts/main/scripts/captcha-solver/captcha-solver.user.js) |
| [Cloudflare Turnstile Auto](./scripts/cf-turnstile-auto/) | challenges.cloudflare.com, turnstile.com, any page | Auto-clicks the Cloudflare Turnstile checkbox so non-interactive challenges complete themselves. Uses isTrusted-spoofed pointer events on the shadow-DOM checkbox. No UI floater — settings open from the right-click context menu only. | [install](https://raw.githubusercontent.com/chirag127/userscripts/main/scripts/cf-turnstile-auto/cf-turnstile-auto.user.js) |
| [Cloudflare Turnstile Auto-Bypass](./scripts/turnstile-auto-bypass/) | any page, challenges.cloudflare.com | Solves Cloudflare Turnstile without you: clicks the managed checkbox inside the challenge frame with fake-trusted pointer events, taps the Turnstile API for invisible widgets, fires input/change so SPAs see the token, and reloads stuck &quot;Just a moment&quot; interstitials. ScriptCat switches in the popup, on by default. | [install](https://raw.githubusercontent.com/chirag127/userscripts/main/scripts/turnstile-auto-bypass/turnstile-auto-bypass.user.js) |
| [Copy email links](./scripts/copy-email-links/) | any page | When you click a mailto: link, copy the email address to your clipboard instead of opening the OS mail client. Toast confirms the copy. Replaces the closed-source &quot;Copy email links&quot; Chrome extension (ocffkcplakjlhbaadfcokiiflaelnaib). | [install](https://raw.githubusercontent.com/chirag127/userscripts/main/scripts/copy-email-links/copy-email-links.user.js) |
| [Copy highlighted links](./scripts/copy-highlighted-links/) | any page | Copy URLs of every link found in the current text selection to the clipboard (one per line). Tampermonkey menu command — same behavior as the &quot;Copy Highlighted Links&quot; Chrome extension by CraftedIntuition, plus plain-text URL detection. | [install](https://raw.githubusercontent.com/chirag127/userscripts/main/scripts/copy-highlighted-links/copy-highlighted-links.user.js) |
| [Coupon &amp; Referral Stack](./scripts/coupon-stack/) | any page | Finds the promo / coupon / referral box on any retailer page, tries your code pool (gray &quot;new-customer-only&quot; codes and coloured retailer-margin promo codes), and stacks the best pair when the site allows two slots. Local only, no server. | [install](https://raw.githubusercontent.com/chirag127/userscripts/main/scripts/coupon-stack/coupon-stack.user.js) |
| [Fake Filler](./scripts/fake-filler/) | any page | Fill every form input/textarea/select on the page with realistic dummy data via a hotkey (Ctrl+Shift+F) or the userscript menu. Replaces the &quot;Fake Filler&quot; Chrome extension for quick form testing. | [install](https://raw.githubusercontent.com/chirag127/userscripts/main/scripts/fake-filler/fake-filler.user.js) |
| [Force old.reddit.com](./scripts/reddit-force-old/) | reddit.com, sh.reddit.com | Redirect new Reddit (www/sh/bare) to old.reddit.com. Old UI loads faster, no infinite-scroll, saner comment threading. | [install](https://raw.githubusercontent.com/chirag127/userscripts/main/scripts/reddit-force-old/reddit-force-old.user.js) |
| [GeeTest Slider Auto-Bypass](./scripts/geetest-auto-bypass/) | any page, geetest.com | Opens GeeTest v3/v4 sliders and drags the handle across the track with humanised pointer steps, retrying on failure. ScriptCat switch, on by default, no solver API. | [install](https://raw.githubusercontent.com/chirag127/userscripts/main/scripts/geetest-auto-bypass/geetest-auto-bypass.user.js) |
| [GitHub Bulk Unfollow](./scripts/gh-bulk-unfollow/) | github.com | Review everyone you follow on GitHub in a dry-run queue, then bulk-unfollow with a hard cap, whitelist and 3 parallel POSTs using the page&#39;s authenticity_token. | [install](https://raw.githubusercontent.com/chirag127/userscripts/main/scripts/gh-bulk-unfollow/gh-bulk-unfollow.user.js) |
| [GitHub: My Issues Button](./scripts/gh-my-issues/) | github.com | Adds a &quot;My issues&quot; button to GitHub&#39;s header that opens all issues involving your account. | [install](https://raw.githubusercontent.com/chirag127/userscripts/main/scripts/gh-my-issues/gh-my-issues.user.js) |
| [GitHub: My Pull Requests Button](./scripts/gh-my-pull-requests/) | github.com | Adds a &quot;My pull requests&quot; button to GitHub&#39;s header that opens all pull requests involving your account. | [install](https://raw.githubusercontent.com/chirag127/userscripts/main/scripts/gh-my-pull-requests/gh-my-pull-requests.user.js) |
| [GreasyFork Plus](./scripts/greasyfork-plus/) | greasyfork.org, sleazyfork.org, greasyfork.org.cn | A faster, clearer GreasyFork: inline code viewer with diff, install tracking, library/stat links, filtering and sorting on listing pages, author stats, and a compact dark UI. | [install](https://raw.githubusercontent.com/chirag127/userscripts/main/scripts/greasyfork-plus/greasyfork-plus.user.js) |
| [hCaptcha Auto-Bypass](./scripts/hcaptcha-auto-bypass/) | any page, newassets.hcaptcha.com, hcaptcha.com | Ticks the hCaptcha checkbox inside its frame with fake-trusted pointer events and calls hcaptcha.execute() for invisible widgets. ScriptCat switches, on by default, no solver API. | [install](https://raw.githubusercontent.com/chirag127/userscripts/main/scripts/hcaptcha-auto-bypass/hcaptcha-auto-bypass.user.js) |
| [Instagram: Reel &amp; Post Downloader](./scripts/ig-reel-downloader/) | instagram.com | Lists every media URL in the current reel or post through Instagram&#39;s media info API, with resolution and type, so you can copy or download each file plus a sidecar JSON carrying caption and author. | [install](https://raw.githubusercontent.com/chirag127/userscripts/main/scripts/ig-reel-downloader/ig-reel-downloader.user.js) |
| [Instagram: Story Viewer](./scripts/ig-story-viewer/) | instagram.com | Opens any public profile&#39;s story without following it: resolves the account through Instagram&#39;s web_profile_info API, plays the reel_media items in a tray with arrow/J/K navigation, and downloads each item. | [install](https://raw.githubusercontent.com/chirag127/userscripts/main/scripts/ig-story-viewer/ig-story-viewer.user.js) |
| [Instagram: Unfollow Non-Followers](./scripts/ig-unfollow-nonfollowers/) | instagram.com | Lists every account you follow that does not follow you back, keeps a whitelist, and bulk-unfollows through Instagram&#39;s own friendships API with a dry run, a hard cap, 3 paced workers and a live log. | [install](https://raw.githubusercontent.com/chirag127/userscripts/main/scripts/ig-unfollow-nonfollowers/ig-unfollow-nonfollowers.user.js) |
| [Link Klipper (userscript)](./scripts/link-klipper/) | any page | Extract every link on the current page and export as CSV download or plain-text clipboard. Captures &lt;a href&gt; + &lt;img src&gt;. Userscript replacement for the &quot;Link Klipper&quot; Chrome extension by Codebox.in. | [install](https://raw.githubusercontent.com/chirag127/userscripts/main/scripts/link-klipper/link-klipper.user.js) |
| [LinkedIn Connection Export](./scripts/li-connection-export/) | linkedin.com | Exports your LinkedIn connections to CSV or JSON with name, headline and profile URL, paging the Voyager API and deduping by profile id. | [install](https://raw.githubusercontent.com/chirag127/userscripts/main/scripts/li-connection-export/li-connection-export.user.js) |
| [LinkedIn Viewed Capture](./scripts/li-viewed-capture/) | linkedin.com | Captures your &quot;who viewed your profile&quot; list before LinkedIn truncates it, paging and deduping, then exports CSV or JSON. | [install](https://raw.githubusercontent.com/chirag127/userscripts/main/scripts/li-viewed-capture/li-viewed-capture.user.js) |
| [LinkedIn Withdraw Invites](./scripts/li-withdraw-invites/) | linkedin.com | Withdraws pending LinkedIn invitations in bulk with a dry-run list, live progress and a per-invite log. | [install](https://raw.githubusercontent.com/chirag127/userscripts/main/scripts/li-withdraw-invites/li-withdraw-invites.user.js) |
| [Metered Paywall Reset](./scripts/metered-paywall-reset/) | any page | Read the full text behind a metered paywall from the page&#39;s own JSON-LD articleBody, the AMP copy, or a public archive — and reset the meter cookie. No login, no server, no build. | [install](https://raw.githubusercontent.com/chirag127/userscripts/main/scripts/metered-paywall-reset/metered-paywall-reset.user.js) |
| [Open all links in selection](./scripts/open-links-in-selection/) | any page | Tampermonkey menu command — opens every link found in the current text selection in new tabs. Catches both &lt;a href&gt; elements AND plain-text URLs (http://, https://, www.). | [install](https://raw.githubusercontent.com/chirag127/userscripts/main/scripts/open-links-in-selection/open-links-in-selection.user.js) |
| [Paywall Bypass](./scripts/paywall-bypass/) | any page | Bypasses metered/hard paywalls: reads the articleBody JSON-LD the page already ships, falls back to AMP, then archive.ph / Wayback Machine. No UI floater — settings open from the right-click context menu only. | [install](https://raw.githubusercontent.com/chirag127/userscripts/main/scripts/paywall-bypass/paywall-bypass.user.js) |
| [Per-domain persistent scratchpad](./scripts/per-site-scratchpad/) | any page | Fixed-position textarea per hostname. Notes persist across page loads via GM storage. Toggle from menu, Esc to close. Useful for jotting selectors, TODOs, or credentials-in-progress without a second tab. | [install](https://raw.githubusercontent.com/chirag127/userscripts/main/scripts/per-site-scratchpad/per-site-scratchpad.user.js) |
| [Picture-in-Picture Hotkey](./scripts/pip-hotkey/) | any page | Toggle Picture-in-Picture on the largest/active &lt;video&gt; with a hotkey (Alt+P) or the userscript menu. Replaces Google&#39;s &quot;Picture-in-Picture Extension&quot;. | [install](https://raw.githubusercontent.com/chirag127/userscripts/main/scripts/pip-hotkey/pip-hotkey.user.js) |
| [Preview shortlinks on hover](./scripts/expand-shortlinks/) | any page | Hover a bit.ly / t.co / tinyurl / etc. link and see the resolved destination in a tooltip before clicking. Avoids opening blind shorteners that may point to malware or trackers. | [install](https://raw.githubusercontent.com/chirag127/userscripts/main/scripts/expand-shortlinks/expand-shortlinks.user.js) |
| [Read Aloud](./scripts/read-aloud/) | any page | Read the selected text (or the whole article) aloud using the browser&#39;s built-in speech synthesis. Hotkey Alt+R to start/stop, Alt+. to pause/resume. Replaces the &quot;Read Aloud&quot; Chrome extension for basic TTS. | [install](https://raw.githubusercontent.com/chirag127/userscripts/main/scripts/read-aloud/read-aloud.user.js) |
| [reCAPTCHA v2 Auto-Bypass](./scripts/recaptcha-auto-bypass/) | any page, google.com, recaptcha.net | Ticks reCAPTCHA v2 checkboxes and fires grecaptcha.execute() for v3/invisible, with fake-trusted pointer events inside the anchor frame. ScriptCat switches, on by default, no solver API. | [install](https://raw.githubusercontent.com/chirag127/userscripts/main/scripts/recaptcha-auto-bypass/recaptcha-auto-bypass.user.js) |
| [Reddit: Mass Delete](./scripts/reddit-mass-delete/) | reddit.com, old.reddit.com | Finds your own comments and posts by subreddit and date range, shows a dry-run plan, then deletes them through Reddit&#39;s /api/delete with optional overwrite first, 3 paced workers and a per-item retry log. | [install](https://raw.githubusercontent.com/chirag127/userscripts/main/scripts/reddit-mass-delete/reddit-mass-delete.user.js) |
| [Region &amp; Geo Unlock](./scripts/region-select/) | any page | Override the region a site reads from its own cookie on any host that trusts a client-side signal, with a per-site cookie table, an IP-locked &quot;you need a proxy&quot; notice, and dry-run → apply → reset. No proxy, no tunnel. | [install](https://raw.githubusercontent.com/chirag127/userscripts/main/scripts/region-select/region-select.user.js) |
| [Reopen recent URLs (cross-tab history)](./scripts/reopen-recent-urls/) | any page | Keep a rolling ring-buffer of the last 30 URLs you closed across all tabs. Menu command opens an overlay listing them; click any to reopen in a new tab. Survives tab-close and browser restart via GM_setValue. | [install](https://raw.githubusercontent.com/chirag127/userscripts/main/scripts/reopen-recent-urls/reopen-recent-urls.user.js) |
| [Restore right-click + selection + hotkeys](./scripts/anti-hijack-guard/) | any page | Neutralises pages that block right-click, text selection, copy/cut, drag, and keyboard shortcuts. Stops the hijack at document-start before the host page&#39;s handlers register. | [install](https://raw.githubusercontent.com/chirag127/userscripts/main/scripts/anti-hijack-guard/anti-hijack-guard.user.js) |
| [SERP — Toggle site:reddit.com button](./scripts/search-reddit-button/) | google.com, duckduckgo.com, bing.com | One-click button to add/remove `site:reddit.com` from the current search query on Google, DuckDuckGo, and Bing. For when you want real answers, not SEO chum. | [install](https://raw.githubusercontent.com/chirag127/userscripts/main/scripts/search-reddit-button/search-reddit-button.user.js) |
| [SERP: highlight oriz-recommended sites](./scripts/serp-oriz-highlight/) | google.com, google.co.in, duckduckgo.com, bing.com | Adds a small gold star to search-result rows on Google, DuckDuckGo, and Bing when the hostname appears in Chirag&#39;s curated 2026 links directory at links.oriz.in. Hover shows why the site is recommended, its tier (free/signup/freemium), and whether it matches our stack. | [install](https://raw.githubusercontent.com/chirag127/userscripts/main/scripts/serp-oriz-highlight/serp-oriz-highlight.user.js) |
| [SERP: open all article results](./scripts/serp-open-articles/) | google.com, bing.com, duckduckgo.com, search.brave.com, startpage.com, kagi.com | Add a button to search engine result pages that opens all article-type results in new tabs. Skips videos, social, shopping, maps. Deduplicates by URL. Caps at 10 tabs by default with a confirmation dialog above 5. | [install](https://raw.githubusercontent.com/chirag127/userscripts/main/scripts/serp-open-articles/serp-open-articles.user.js) |
| [StereoToMono](./scripts/stereo-to-mono/) | any page | Convert stereo audio to mono on any page. Auto-detects playing &lt;video&gt; and &lt;audio&gt; elements. Toggle via Tampermonkey menu. | [install](https://raw.githubusercontent.com/chirag127/userscripts/main/scripts/stereo-to-mono/stereo-to-mono.user.js) |
| [Strip URL tracking params](./scripts/url-cleaner/) | any page | Strip utm_*, fbclid, gclid, mc_eid, msclkid etc. from the address bar on load and from URLs copied to clipboard. No more tracking-tagged links pasted into chats. | [install](https://raw.githubusercontent.com/chirag127/userscripts/main/scripts/url-cleaner/url-cleaner.user.js) |
| [TabSync Notes](./scripts/x-tabsync-notes/) | * | Cross-tab scratch notes and clipboard sharing. Save the current page or selected text as a note from any tab, and see it appear live in every other open tab through ScriptCat&#39;s cross-tab storage events. Copy, pin, delete, export. Lives in the ScriptCat menu, shows a panel on demand, and never touches the page when idle. | [install](https://raw.githubusercontent.com/chirag127/userscripts/main/scripts/x-tabsync-notes/x-tabsync-notes.user.js) |
| [TikTok Compression Bypass](./scripts/tiktok-compression-bypass/) | tiktok.com | Lists every stream TikTok actually requested for the current video and lets you switch to the highest-bitrate one, capturing new variants as the player fetches them. | [install](https://raw.githubusercontent.com/chirag127/userscripts/main/scripts/tiktok-compression-bypass/tiktok-compression-bypass.user.js) |
| [TikTok India Unlock](./scripts/tiktok-india-unlock/) | tiktok.com, urlebird.com, tikwm.com, ssstik.io, tiktokv.com | Opens any TikTok link through a working mirror when tiktok.com is blocked or region-gated, with a saved mirror list and one-click handoff. | [install](https://raw.githubusercontent.com/chirag127/userscripts/main/scripts/tiktok-india-unlock/tiktok-india-unlock.user.js) |
| [TikTok Live Chat Log](./scripts/tiktok-live-chat/) | tiktok.com | Records live chat into a filterable, exportable log with pause, per-user filter and gift tracking. | [install](https://raw.githubusercontent.com/chirag127/userscripts/main/scripts/tiktok-live-chat/tiktok-live-chat.user.js) |
| [TikTok Seek Controls](./scripts/tiktok-seek-controls/) | tiktok.com | Arrow-key seeking, J/K/L style jumps, speed steps and frame nudges on TikTok, with a small on-screen readout. | [install](https://raw.githubusercontent.com/chirag127/userscripts/main/scripts/tiktok-seek-controls/tiktok-seek-controls.user.js) |
| [Top1000Repos Hide Repositories](./scripts/top1000repos-hide/) | top1000repos.com | Clear native hide controls and opt-in secret Gist sync, including restores. | [install](https://raw.githubusercontent.com/chirag127/userscripts/main/scripts/top1000repos-hide/top1000repos-hide.user.js) |
| [Udemy Complete All Lectures](./scripts/udemy-complete-all/) | udemy.com, tcsglobal.udemy.com | One click marks every remaining lecture, quiz and lab in a Udemy course (or TCS Global Udemy) as complete, through the app&#39;s own completion API. No watching, no downloading. | [install](https://raw.githubusercontent.com/chirag127/userscripts/main/scripts/udemy-complete-all/udemy-complete-all.user.js) |
| [Video Speed Controller](./scripts/video-speed-controller/) | any page | Control playback speed of any HTML5 &lt;video&gt;/&lt;audio&gt; with keyboard shortcuts (S slower, D faster, R reset, Z rewind 5s, X advance 5s) plus a draggable on-video speed overlay. Replaces the &quot;Video Speed Controller&quot; Chrome extension. | [install](https://raw.githubusercontent.com/chirag127/userscripts/main/scripts/video-speed-controller/video-speed-controller.user.js) |
| [X — Not interested quick button](./scripts/x-not-interested/) | x.com, twitter.com | Add a one-click Not interested button beside each post&#39;s More menu on X. | [install](https://raw.githubusercontent.com/chirag127/userscripts/main/scripts/x-not-interested/x-not-interested.user.js) |
| [X Mass Unfollow](./scripts/x-mass-unfollow/) | x.com, twitter.com | Bulk-unfollow accounts on X from a reviewable dry-run queue: whitelist, protected/mutual skip rules, hard cap, 3 parallel workers against friendships/destroy. | [install](https://raw.githubusercontent.com/chirag127/userscripts/main/scripts/x-mass-unfollow/x-mass-unfollow.user.js) |
| [X Media Harvest](./scripts/x-media-harvest/) | x.com, twitter.com | Harvest every image and video URL from an X profile, thread or search into a deduped preview, verify the links, then export a URL list and JSON manifest. | [install](https://raw.githubusercontent.com/chirag127/userscripts/main/scripts/x-media-harvest/x-media-harvest.user.js) |
| [X Thread Export](./scripts/x-thread-export/) | x.com, twitter.com | Walk any X thread from a single tweet URL, preview every post, then export author/text/time/media URLs as clean Markdown and JSON using the page&#39;s own session. | [install](https://raw.githubusercontent.com/chirag127/userscripts/main/scripts/x-thread-export/x-thread-export.user.js) |
| [X Tweet Deleter](./scripts/x-tweet-deleter/) | x.com, twitter.com | Delete your own X posts by date range and keyword: scan your timeline into a dry-run list, confirm once, then delete 3 at a time with retry and a per-tweet log. | [install](https://raw.githubusercontent.com/chirag127/userscripts/main/scripts/x-tweet-deleter/x-tweet-deleter.user.js) |
| [YouTube — Copy Title + Channel + URL as markdown](./scripts/youtube-copy-context/) | youtube.com, m.youtube.com | Ctrl+Shift+Y copies the current video as a markdown link with title, channel, and a timestamped URL. Shortcut remappable via menu. | [install](https://raw.githubusercontent.com/chirag127/userscripts/main/scripts/youtube-copy-context/youtube-copy-context.user.js) |
| [YouTube — Dislike (D)](./scripts/youtube-dislike-shortcut/) | youtube.com, m.youtube.com | Press D to dislike the current video. Atomic — does one thing only. | [install](https://raw.githubusercontent.com/chirag127/userscripts/main/scripts/youtube-dislike-shortcut/youtube-dislike-shortcut.user.js) |
| [YouTube — Dislike &amp; next (X)](./scripts/youtube-dislike-and-next-shortcut/) | youtube.com, m.youtube.com | Press X to dislike the current video AND immediately skip to the next one. Key is remappable via the Tampermonkey menu. | [install](https://raw.githubusercontent.com/chirag127/userscripts/main/scripts/youtube-dislike-and-next-shortcut/youtube-dislike-and-next-shortcut.user.js) |
| [YouTube — Hide Shorts everywhere](./scripts/youtube-hide-shorts/) | youtube.com, m.youtube.com | Hides Shorts shelves + sidebar entry, and redirects /shorts/&lt;id&gt; to /watch?v=&lt;id&gt; so Shorts play as regular videos. | [install](https://raw.githubusercontent.com/chirag127/userscripts/main/scripts/youtube-hide-shorts/youtube-hide-shorts.user.js) |
| [YouTube — Like &amp; next (A)](./scripts/youtube-like-and-next-shortcut/) | youtube.com, m.youtube.com | Press A to like the current video AND immediately skip to the next one. Key is remappable via the Tampermonkey menu. | [install](https://raw.githubusercontent.com/chirag127/userscripts/main/scripts/youtube-like-and-next-shortcut/youtube-like-and-next-shortcut.user.js) |
| [YouTube — Nav shortcuts (next + previous)](./scripts/youtube-nav-shortcuts/) | youtube.com, m.youtube.com | Combined: press N to jump to the next video, P to the previous. Both keys are remappable via the Tampermonkey menu. | [install](https://raw.githubusercontent.com/chirag127/userscripts/main/scripts/youtube-nav-shortcuts/youtube-nav-shortcuts.user.js) |
| [YouTube — Next video (N)](./scripts/youtube-next-video-shortcut/) | youtube.com, m.youtube.com | Press N to jump to the next video. Atomic — does one thing only. | [install](https://raw.githubusercontent.com/chirag127/userscripts/main/scripts/youtube-next-video-shortcut/youtube-next-video-shortcut.user.js) |
| [YouTube — No autoplay + no end cards](./scripts/youtube-no-autoplay/) | youtube.com, m.youtube.com | Kills autoplay, hides end-card overlays, and auto-dismisses the &quot;Video paused. Continue watching?&quot; modal. Stops YouTube from stealing your next hour. | [install](https://raw.githubusercontent.com/chirag127/userscripts/main/scripts/youtube-no-autoplay/youtube-no-autoplay.user.js) |
| [YouTube — Previous video (P)](./scripts/youtube-prev-video-shortcut/) | youtube.com, m.youtube.com | Press P to jump to the previous video. Atomic — does one thing only. | [install](https://raw.githubusercontent.com/chirag127/userscripts/main/scripts/youtube-prev-video-shortcut/youtube-prev-video-shortcut.user.js) |
| [YouTube — Reaction shortcuts (like + dislike)](./scripts/youtube-reaction-shortcuts/) | youtube.com, m.youtube.com | Combined: press S to like, D to dislike the current video. Both keys are remappable via the Tampermonkey menu. | [install](https://raw.githubusercontent.com/chirag127/userscripts/main/scripts/youtube-reaction-shortcuts/youtube-reaction-shortcuts.user.js) |
| [YouTube AI Companion](./scripts/youtube-ai-companion/) | youtube.com | Transcript-grounded summaries, chat, and reviewed AI segment suggestions. | [install](https://raw.githubusercontent.com/chirag127/userscripts/main/scripts/youtube-ai-companion/youtube-ai-companion.user.js) |
| [YouTube Codec Info Overlay](./scripts/youtube-codec-info/) | youtube.com, m.youtube.com | Shows the active video codec, resolution, and decode status as an overlay on YouTube so you can verify H.264 is being used and see why the VM renders static. Diagnostic tool. | [install](https://raw.githubusercontent.com/chirag127/userscripts/main/scripts/youtube-codec-info/youtube-codec-info.user.js) |
| [YouTube Force H.264](./scripts/youtube-force-h264/) | youtube.com, m.youtube.com | Forces YouTube to serve H.264 (AVC) instead of VP9/AV1 by hiding non-H.264 codec support from the player. No extension, no GPU needed — works in headless VMs. | [install](https://raw.githubusercontent.com/chirag127/userscripts/main/scripts/youtube-force-h264/youtube-force-h264.user.js) |
| [YouTube Force Max Resolution](./scripts/youtube-force-480p/) | youtube.com, m.youtube.com | Caps YouTube video quality at 480p so the VM/software decoder never has to handle 1080p VP9/AV1 frames it cannot render. Works without a GPU. | [install](https://raw.githubusercontent.com/chirag127/userscripts/main/scripts/youtube-force-480p/youtube-force-480p.user.js) |
| [YouTube Highest Quality](./scripts/yt-highest-quality/) | youtube.com | Always play YouTube at the highest quality the video and connection allow. Sets the persistent player preference once, then keeps each new video at max as it loads. No menu clicking, no per-video babysitting. | [install](https://raw.githubusercontent.com/chirag127/userscripts/main/scripts/yt-highest-quality/yt-highest-quality.user.js) |
| [YouTube Multiselect (API)](./scripts/yt-multiselect/) | youtube.com | Select videos with checkboxes on ANY YouTube page (search, playlist, subscriptions, channel, home) and bulk Save to Watch Later / playlist, queue, like, unlike, not interested, unsubscribe, hide watched, shift-range select, filter-select, export, copy, load entire page - powered by YouTube&#39;s InnerTube API. No per-video menu clicking. | [install](https://raw.githubusercontent.com/chirag127/userscripts/main/scripts/yt-multiselect/yt-multiselect.user.js) |
| [YT Bookmarks](./scripts/yt-bookmarks/) | youtube.com | Named timestamps on any YouTube video, kept in synced storage. Click one to jump there, delete the ones you no longer need. | [install](https://raw.githubusercontent.com/chirag127/userscripts/main/scripts/yt-bookmarks/yt-bookmarks.user.js) |
| [YT Hotkeys](./scripts/yt-hotkeys/) | youtube.com | Six rebindable YouTube shortcuts. One &quot;Settings…&quot; menu entry opens a popup. The only script in the collection that binds a keydown listener. | [install](https://raw.githubusercontent.com/chirag127/userscripts/main/scripts/yt-hotkeys/yt-hotkeys.user.js) |
| [YT Playlist Decay](./scripts/yt-playlist-decay/) | youtube.com | Scores each playlist row for how likely you are to ever watch it — deep in the list, long, on a big playlist — and ranks the worst offenders. Read-only. | [install](https://raw.githubusercontent.com/chirag127/userscripts/main/scripts/yt-playlist-decay/yt-playlist-decay.user.js) |
| [YT Playlist Filter](./scripts/yt-playlist-filter/) | youtube.com | Live filter over playlist rows on /playlist and in the watch-page playlist panel. Escape clears. | [install](https://raw.githubusercontent.com/chirag127/userscripts/main/scripts/yt-playlist-filter/yt-playlist-filter.user.js) |
| [YT Playlist Notes](./scripts/yt-playlist-notes/) | youtube.com | One note per video on a playlist, kept in synced storage, with a dot on every row that already has one. | [install](https://raw.githubusercontent.com/chirag127/userscripts/main/scripts/yt-playlist-notes/yt-playlist-notes.user.js) |
| [YT Playlist Prune](./scripts/yt-playlist-prune/) | youtube.com | Detect unavailable playlist rows and duplicate video IDs. Never removes anything. | [install](https://raw.githubusercontent.com/chirag127/userscripts/main/scripts/yt-playlist-prune/yt-playlist-prune.user.js) |
| [YT Playlist Series Gap](./scripts/yt-playlist-series-gap/) | youtube.com | Reads episode numbers from playlist titles and reports missing and duplicate episodes within each range. | [install](https://raw.githubusercontent.com/chirag127/userscripts/main/scripts/yt-playlist-series-gap/yt-playlist-series-gap.user.js) |
| [YT Playlist Stats](./scripts/yt-playlist-stats/) | youtube.com | Playlist duration totals, watch time at 1.25x/1.5x/2x, a finish-by clock time, channel mix, and an optional API deep scan. | [install](https://raw.githubusercontent.com/chirag127/userscripts/main/scripts/yt-playlist-stats/yt-playlist-stats.user.js) |
| [YT Queue Restore](./scripts/yt-queue-restore/) | youtube.com | A hover +Q button on feed and search video cards that adds the video to Watch Later in one click. Off by default. | [install](https://raw.githubusercontent.com/chirag127/userscripts/main/scripts/yt-queue-restore/yt-queue-restore.user.js) |
| [YT Series Forge](./scripts/yt-series-forge/) | youtube.com | Builds explanation/recap playlists for a series: learns the real episode count, ranks channels on the quality of their videos (never subscriber count), reuses an existing playlist when the channel already has one, and makes exactly ONE AI call at the end with all gathered context. | [install](https://raw.githubusercontent.com/chirag127/userscripts/main/scripts/yt-series-forge/yt-series-forge.user.js) |
