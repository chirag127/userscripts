---
type: Reference
description: Design decisions evident in the userscripts code and AGENTS.md.
tags: [userscripts, decisions]
generated: {by: claude-code, at: 2026-12-07}
---

# Decisions

- One repository per script. Each child owns its history, releases and issues. Commit and push the child first, then update the gitlink here.
- Generated output is built, not hand-edited. The README catalog table and `dist/` come from `build-catalog.mjs`.
- Build and validation use the Node standard library only, so CI runs them without an install.
- Install links point at each child repository's raw `.user.js` on its configured branch, so managers auto-update from there.
- Scripts open UI only on explicit user action (menu, toolbar or shortcut). No floating launchers on publisher pages.
- Free features stay free. Adding paid services or API keys to an existing free feature needs user approval.
