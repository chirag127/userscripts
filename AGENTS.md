# AGENTS.md — userscripts

Curated collection of atomic userscripts (`scripts/<name>/<name>.user.js`) plus the static catalog site deployed to `userscripts.oriz.in`.

## Commands

- `pnpm run validate` — validates `==UserScript==` headers (`node scripts/validate-userscripts.mjs`).
- `pnpm run build` — builds the static catalog into `dist/` (`node scripts/build-catalog.mjs`).
- `pnpm test` — runs JSDOM/Node tests (`node --test tests/`).
- `pnpm run lint` — runs validation, tests, and syntax check on `scripts/build-catalog.mjs`.

## Rules

- Keep each script atomic under `scripts/<name>/<name>.user.js` with a companion `README.md` and valid `==UserScript==` metadata.
- Do not hand-edit generated catalog tables or `dist/` artifacts; regenerate via `pnpm run build`.
- Preserve `.gitmodules` and `fork/` submodules as configured; verify `pnpm run lint` passes after script or build changes.

## OKF

Repository knowledge bundle: centralized workspace OKF (`C:/ws/`C:/ws/okf/projects/userscripts.md`projects/userscripts.md`)
