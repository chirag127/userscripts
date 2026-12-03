> Canonical maintained source: [chirag127/userscripts](https://github.com/chirag127/userscripts). [Install](https://raw.githubusercontent.com/chirag127/userscripts/main/scripts/top1000repos-hide/top1000repos-hide.user.js). Imported from `top1000repos-hide-userscript`; provenance: [migration manifest](../../docs/migration-manifest.json).

# Top1000Repos Hide Repositories

Labels the site's native hide buttons and optionally syncs hidden repository IDs through a GitHub secret Gist. Restore repositories using the site's Hidden tab.

## Install and configure

Follow the [userscript install guide](https://github.com/chirag127/userscript-install-guide), then install `top1000repos-hide.user.js`.

Open the userscript manager's **Settings…** menu. Cloud sync is off by default. Enter a GitHub token with Gist write permission and an existing secret Gist ID, then explicitly enable sync and save. Alternatively, **Create secret Gist and enable sync** asks for confirmation before creating a Gist or uploading data. Configure the same Gist on each browser.

**Secret means unlisted, not private or encrypted.** Anyone with the Gist URL can read repository IDs and restore history. GitHub retains file revision history. Do not use this for sensitive data. Tokens are stored in userscript-manager storage, never uploaded in sync files or logged. Blank token input retains the saved token. Enter credentials only on a trusted site/browser: the settings form is part of the page.

## Sync behavior

Sync runs at startup and every minute when enabled. Each browser owns a separate Gist file so simultaneous device uploads do not replace each other's records. Per-repository logical clocks and device-ID tie breaking resolve concurrent changes deterministically; restore tombstones are retained. Concurrent changes are not ordered by wall-clock time. A subsequent sync converges changes made during another device's upload.

Local changes are sampled every second, including while sync is disabled. Web Locks serialize sync across tabs on the same origin. Imported changes reload the page because the site's native store does not observe storage changes. Other open site tabs reload when the native hidden list changes, preventing stale in-memory lists from overwriting imported changes. Clearing site storage creates a new device identity; do not clone browser profiles with their site storage to independent devices.

Malformed data, public Gists, truncated files, authentication failures and network failures stop sync without discarding the local hidden list. Disable sync to stop network requests; this does not delete the Gist or its history. The script only syncs the native `repo_id_blacklist` list, not bookmarks or excluded topics.

## Verification

Run `node test_sync.cjs` and `python test_browser.py` (Playwright and Chromium required). The sync test uses a simulated GitHub transport and does not create or modify a real Gist. Live authenticated sync still requires an explicit user opt-in and credentials.
