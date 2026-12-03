> Canonical maintained source: [chirag127/userscripts](https://github.com/chirag127/userscripts). [Install](https://raw.githubusercontent.com/chirag127/userscripts/main/scripts/tiktok-compression-bypass/tiktok-compression-bypass.user.js). Imported from `tiktok-compression-bypass-userscript`; provenance: [migration manifest](../../docs/migration-manifest.json).

# TikTok Compression Bypass

Swaps the re-encoded stream for the highest-bitrate source TikTok already shipped to the page.

## Install

Follow the [install guide](https://github.com/chirag127/userscript-install-guide), then install:

```
https://raw.githubusercontent.com/chirag127/userscripts/main/scripts/tiktok-compression-bypass/tiktok-compression-bypass.user.js
```

## Usage

Open a video, press the HQ chip (Alt+Q), pick a source from the list. Nothing is downloaded.

## Limits

- Only offers encodes the page already received
- Switching restarts the buffer
- Live streams usually expose one source

## Risk

Gray: playback only, no re-hosting.

Part of the [userscript collection](https://github.com/chirag127/userscript-install-guide).
