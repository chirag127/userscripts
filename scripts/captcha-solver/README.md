> Canonical maintained source: [chirag127/userscripts](https://github.com/chirag127/userscripts). [Install](https://raw.githubusercontent.com/chirag127/userscripts/main/scripts/captcha-solver/captcha-solver.user.js). Imported from `captcha-solver-userscript`; provenance: [migration manifest](../../docs/migration-manifest.json).

# CAPTCHA Solver

Solves reCAPTCHA v2 image grids, text/math CAPTCHAs, and hCaptcha text challenges via a
**free OpenAI-compatible AI vision endpoint you configure ONCE** (the key is shared
across all your userscripts under `shared-ai-key`). Falls back to a 2captcha relay.
No floating UI — settings open from the **right-click context menu** only.

> ⚠️ Automating CAPTCHAs can violate a site's ToS and get your IP/account rate-limited
> or banned. Use at your own risk. The script uses synthetic clicks, which CAPTCHA
> providers may still reject.

## Install

[Install captcha-solver.user.js](https://raw.githubusercontent.com/chirag127/userscripts/main/scripts/captcha-solver/captcha-solver.user.js)

## Configure (once)

On any page with a CAPTCHA, right-click → **CAPTCHA Solver** menu:

| Item | What it does |
|------|--------------|
| Set shared AI key… | Stores the OpenAI-compatible key in `localStorage` under `shared-ai-key` — every script reads the same key |
| Set AI endpoint… | Default `https://api.openai.com/v1`; point at Groq, OpenRouter, LM Studio, Ollama, etc. |
| Set AI model… | Default `gpt-4o-mini` |
| Set 2captcha key… | Optional relay fallback |
| Auto-solve ON/OFF | Solves CAPTCHAs as they appear |

## Use

Right-click → pick:
- **Solve reCAPTCHA v2 grid** — reads the grid, asks the AI for tile indices, clicks them, presses Verify
- **Solve text / math CAPTCHA** — reads the image, types the answer into the input
- **Solve hCaptcha text** — reads the hCaptcha text, types it into the response field
- **Relay to 2captcha** — submits to 2captcha's API and returns the task ID to poll

## License

[MIT](LICENSE) © 2026 chirag127
