> Canonical maintained source: [chirag127/userscripts](https://github.com/chirag127/userscripts). [Install](https://raw.githubusercontent.com/chirag127/userscripts/main/scripts/gh-my-issues/gh-my-issues.user.js). Imported from `gh-my-issues-userscript`; provenance: [migration manifest](../../docs/migration-manifest.json).

# GitHub: My Issues Button

Adds a **My issues** button to GitHub's global header. It opens `https://github.com/issues`, GitHub's own page for every issue involving your account.

## Install

Install `gh-my-issues.user.js` with ScriptCat, Tampermonkey or Violentmonkey. The script needs no permissions (`@grant none`), makes no external requests and runs on `https://github.com/*`.

## Behaviour

- One link in the top navigation on every GitHub page.
- Re-attaches after GitHub's client-side navigation.
- No settings, no data collection.

## Update

`@updateURL` and `@downloadURL` point at raw `main`, so ScriptCat picks up new versions automatically.

## License

MIT
