# Userscript consolidation

`chirag127/userscripts` is the canonical maintained repository. Add and update owned userscripts here. Standalone repositories retain historical source and existing local work; they are not future development targets.

The 2026-12-03 migration inspected 52 scripts from checked-out standalone repositories: 45 imported scripts and 7 scripts already present with equivalent implementation bodies. No differing same-name implementation was found. The seven matches are `captcha-autopilot`, `funcaptcha-auto-bypass`, `geetest-auto-bypass`, `hcaptcha-auto-bypass`, `recaptcha-auto-bypass`, `turnstile-auto-bypass`, and `url-cleaner` (formerly `web-url-cleaner-userscript`). Distinct overlapping tools retain their own names and behavior.

[Migration manifest](migration-manifest.json) records source commits, paths, SHA-256 hashes, tracked/untracked status, destinations, and unavailable checkouts. Source hashes describe the migration snapshot, not future versions. Body hashes use UTF-8 text after `// ==/UserScript==`, with CRLF normalized to LF and whitespace retained. Original namespaces remain intact; install/update/support/homepage URLs now target this repository. YouTube core requirements use the copied versioned snapshots under `lib/yt-core/`.

The YouTube AI Companion includes its local, previously untracked implementation, source modules, build, tests, and license. Its manifest identifies this working-copy provenance explicitly; the old source commit alone does not contain those files. It remains a development preview. Top1000Repos Hide came from a local repository with no origin remote. No credentials, browser profiles, dependencies, test output, or unrelated repository instructions were imported.

Five registered standalone checkouts were unavailable: `account-selfbot-userscript`, `altcha-auto-bypass-userscript`, `anti-adblock-defuser-userscript`, `antiadblock-defeat-userscript`, and `awswaf-auto-bypass-userscript`. They were not restored or inspected. Existing central ALTCHA and AWS WAF scripts remain available, but equivalence with those missing checkouts was not established. The standalone install guide remains a documentation reference.

## Existing installations

Install the corresponding script from this repository's catalog to switch its update URL. An archived repository cannot redirect an already installed script automatically. Check the manager's replacement prompt and back up script settings before replacing an installation; avoid running old and new copies together. Preserved name/namespace metadata helps managers recognize existing installations, but storage migration depends on the manager.

## Verification

Run `pnpm run lint` and `pnpm run build` from the repository root. The migration tests check source syntax, canonical update URLs, required local libraries, and the migrated Companion and Top1000Repos unit suites. Browser fixtures run separately:

```sh
cd scripts/youtube-ai-companion
npm ci
npm run check
npm run test:browser
```

Run `python scripts/top1000repos-hide/test_browser.py` from the root with Python Playwright and Chromium installed. Fixture passes do not establish live website compatibility or authenticated service behavior.
