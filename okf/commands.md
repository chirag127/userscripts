---
type: Reference
description: Package scripts for validating, testing and building the catalog, with healthy output.
tags: [userscripts, commands, testing]
generated: {by: claude-code, at: 2026-12-07}
---

# Commands

Run from the repository root. Initialize scripts first: `git submodule update --init --jobs 8 -- scripts/`. Then `pnpm install`.

## pnpm run validate

Runs `node scripts/validate-userscripts.mjs`. Verified 2026-12-07 (run with node directly; pnpm was not on PATH):

```
OK — 73 userscripts, all required metadata present.
```

## pnpm test

Runs `node --test "tests/*.test.mjs"`. Verified 2026-12-07 for `tests/catalog.test.mjs` only:

```
ℹ tests 1
ℹ pass 1
ℹ fail 0
```

## pnpm run build

Runs `node scripts/build-catalog.mjs`. Writes `dist/` and the README catalog table. Not run here because it rewrites tracked output. [GUESS] Healthy output is a short success line.

## pnpm run lint

Runs validate, then the tests, then `node --check scripts/build-catalog.mjs`. Healthy output is the validate OK line followed by a test summary with `fail 0`.
