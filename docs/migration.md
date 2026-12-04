# Userscript consolidation

`chirag127/userscripts` is the catalog and integration repository. Each maintained script owns a public repository, linked under `scripts/<slug>/` as a pinned Git submodule. Current repository names, canonical filenames, and branches are recorded in [script-repositories.json](script-repositories.json). Commit and push child changes before updating the parent gitlink. Existing standalone working directories remain in place, including uncommitted work.

The original consolidation below is historical provenance. The subsequent submodule migration restores 53 existing repositories and creates 25 public repositories. Seven overlapping reaction/navigation shortcut scripts are consolidated into `yt-hotkeys`; its legacy preset preserves S/D/N/P/A/X bindings. Disable the old shortcut scripts before installing the unified script. No separate GitHub repositories with those seven shortcut names were found in the account inventory; remote deletion must use verified exact repository names.

The 2026-12-03 migration inspected 52 scripts from checked-out standalone repositories: 45 imported scripts and 7 scripts already present with equivalent implementation bodies. No differing same-name implementation was found. The seven matches are `captcha-autopilot`, `funcaptcha-auto-bypass`, `geetest-auto-bypass`, `hcaptcha-auto-bypass`, `recaptcha-auto-bypass`, `turnstile-auto-bypass`, and `url-cleaner` (formerly `web-url-cleaner-userscript`). Distinct overlapping tools retain their own names and behavior.

[Migration manifest](migration-manifest.json) records source commits, paths, SHA-256 hashes, tracked/untracked status, destinations, and unavailable checkouts. Source hashes describe the migration snapshot, not future versions. Body hashes use UTF-8 text after `// ==/UserScript==`, with CRLF normalized to LF and whitespace retained. Original namespaces remain intact; install/update/support/homepage URLs now target each script's independent repository. YouTube core requirements use the copied versioned snapshots under `lib/yt-core/` in the catalog repository.

The YouTube AI Companion includes its local, previously untracked implementation, source modules, build, tests, and license. Its manifest identifies this working-copy provenance explicitly; the old source commit alone does not contain those files. It remains a development preview. Top1000Repos Hide came from a local repository with no origin remote. No credentials, browser profiles, dependencies, test output, or unrelated repository instructions were imported.

Five registered standalone checkouts were unavailable during the original consolidation: `account-selfbot-userscript`, `altcha-auto-bypass-userscript`, `anti-adblock-defuser-userscript`, `antiadblock-defeat-userscript`, and `awswaf-auto-bypass-userscript`. During the submodule migration, fresh clones of ALTCHA and AWS WAF were compared with the catalog copies: their implementation bodies match after line-ending normalization. The other three remain outside this migration. The standalone install guide remains a documentation reference.

## Existing installations

Install the corresponding script from the catalog to switch its update URL to its independent repository. Raw GitHub URLs do not traverse submodules, so previous central raw install URLs cannot serve the new child files. Preserved name/namespace metadata helps managers recognize existing installations, but settings migration depends on the manager. Previously shipped standalone filenames are retained where inspected. Repository migration is performed without an additional backup, as requested; existing Git history and standalone local checkouts are retained.

## Verification

Run `pnpm run lint` and `pnpm run build` from the repository root. The migration tests check source syntax, canonical update URLs, required local libraries, and the migrated Companion and Top1000Repos unit suites. Browser fixtures run separately:

```sh
cd scripts/youtube-ai-companion
npm ci
npm run check
npm run test:browser
```

Run `python scripts/top1000repos-hide/test_browser.py` from the root with Python Playwright and Chromium installed. Fixture passes do not establish live website compatibility or authenticated service behavior.
