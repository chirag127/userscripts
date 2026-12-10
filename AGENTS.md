# Userscripts collection

This repository maintains independently versioned userscripts and the static install catalog.

## Development

- `pnpm run validate` checks userscript metadata; `pnpm test` runs the Node test suite; `pnpm run build` regenerates the catalog; `pnpm run lint` combines metadata validation, tests, and catalog-builder syntax checking. These commands are defined in `package.json`.
- Each registered `scripts/<name>/` repository owns its changes. Commit and push intended child changes before updating the collection gitlink, when publication is requested.
- Use `.gitmodules` and `docs/script-repositories.json` to identify child repositories and canonical artifacts. Preserve configured fork submodules.
- Regenerate catalog tables and `dist/` through the build rather than editing generated output.

## UI and compatibility

- Do not inject floating launchers or unsolicited panels into publisher pages. Prefer the userscript manager menu, extension toolbar/menu, or an explicit keyboard shortcut unless an on-page control was requested.
- Open tool interfaces only on explicit user action. Reading views should be full-page. Closing a tool view must restore the original page, focus, and scroll.
- Preserve existing actions and free functionality. Adding a paid service, API-key requirement, or paid-model dependency to an existing free feature requires user approval.
- Before installing an update, check menu/shortcut access, absence of unsolicited UI, responsive rendering, page restoration, and existing features. Use the normal installation approval flow; verify installed version, enabled state, and matching source/build. Distinguish automated tests from live-browser checks.
- Read Aloud keeps free browser/OS speech and playback controls. Voice availability depends on the browser and OS; simulated speech tests do not verify audible playback.

## Why these instructions remain

The child-first Git sequence protects independent repository history. Generated-output ownership prevents catalog drift. Explicit UI entry points protect publisher pages and user focus. Free-feature and installation approval boundaries prevent unrequested cost or browser changes.
