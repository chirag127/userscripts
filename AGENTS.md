# AGENTS.md — userscripts

Curated collection of atomic userscripts (`scripts/<name>/<name>.user.js`) plus the static catalog site deployed to `userscripts.oriz.in`.

## Commands

- `pnpm run validate` — validates `==UserScript==` headers (`node scripts/validate-userscripts.mjs`).
- `pnpm run build` — builds the static catalog into `dist/` (`node scripts/build-catalog.mjs`).
- `pnpm test` — runs JSDOM/Node tests (`node --test tests/`).
- `pnpm run lint` — runs validation, tests, and syntax check on `scripts/build-catalog.mjs`.

## Rules

- Each `scripts/<name>/` is an independently maintained public repository registered in `.gitmodules` and `docs/script-repositories.json`. Commit and push child changes before updating the parent gitlink.
- Initialize owned scripts with `git submodule update --init --jobs 8 -- scripts/`. Canonical artifacts come from the manifest; other root artifacts may be compatibility filenames.
- Do not hand-edit generated catalog tables or `dist/` artifacts; regenerate via `pnpm run build`.
- Preserve `.gitmodules` and `fork/` submodules as configured; verify `pnpm run lint` passes after script or build changes.

## OKF

Repository knowledge bundle: `C:/ws/okf/projects-userscripts.md`.
