---
type: Architecture
description: How the userscripts repository turns child script repositories into a static install catalog.
tags: [userscripts, catalog, submodules, architecture]
generated: {by: claude-code, at: 2026-12-07}
---

# Architecture

- Each userscript lives in its own GitHub repository. It is a Git submodule at `scripts/<slug>/`.
- `docs/script-repositories.json` (schemaVersion 1) lists every script: `slug`, `path`, `file`, `repository`, `branch`.
- `scripts/script-inventory.mjs` reads that file. It rejects bad slugs, duplicates, bad branches and missing `.user.js` files. `installUrl()` builds the raw.githubusercontent.com install link.
- `scripts/validate-userscripts.mjs` parses each `==UserScript==` block. Required keys: `@name`, `@version`, `@match`, `@license`, `@downloadURL`.
- `scripts/build-catalog.mjs` writes `dist/index.html`, `dist/s/<name>.html` pages, and copies each `.user.js` into `dist/scripts/<name>/`. It also writes `dist/install.html` from `docs/install-guide.md` (the install guide merged from the former `userscript-install-guide` repo on 2026-12-10) and regenerates the README catalog table.
- `scripts/migrate-submodules.mjs` holds the phased 2026 migration to standalone repositories. It needs `USERSCRIPTS_MIGRATION_STAGE` set to an absolute path. Historical provenance is in `docs/migration-manifest.json` and `docs/migration.md`.
- `lib/yt-core/` holds versioned shared YouTube helper library files.
- `fork/` holds fork submodules (for example OmniRoute); see `fork/README.md`.
- `tests/*.test.mjs` use `node:test`; jsdom is the only dev dependency.
- `site/` holds the project-pages config (`site/site.config.json`), per-script guides (`site/docs/`) and news (`site/news/`). `site.yml` builds it and deploys to the Cloudflare Pages project `userscripts`.
- Hosting: Cloudflare Pages project `userscripts` (`userscripts-f41.pages.dev`, custom domain `userscripts.oriz.in` through a proxied CNAME added 2026-12-10) and GitHub Pages (`dist/`). Workflows: `site.yml`, `deploy.yml` (manual only), `github-pages.yml`, `lint.yml`, `megalinter.yml`, `prerelease.yml`.
