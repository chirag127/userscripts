> Canonical maintained source: [chirag127/userscripts](https://github.com/chirag127/userscripts). [Install](https://raw.githubusercontent.com/chirag127/userscripts/main/scripts/li-withdraw-invites/li-withdraw-invites.user.js). Imported from `li-withdraw-invites-userscript`; provenance: [migration manifest](../../docs/migration-manifest.json).

# LinkedIn Withdraw Invites

Withdraws pending invitations in bulk with a dry run, confirm and per-invite log.

## Install

Follow the [install guide](https://github.com/chirag127/userscript-install-guide), then install:

```
https://raw.githubusercontent.com/chirag127/userscripts/main/scripts/li-withdraw-invites/li-withdraw-invites.user.js
```

## Usage

Open Manage invitations → Sent, press the ↩ chip (Alt+W), Dry run first, then Withdraw.

## Limits

- Driven through the UI because no stable endpoint exists
- One page at a time
- LinkedIn may rate-limit after a few hundred

## Risk

Gray: bulk write on your own account.

Part of the [userscript collection](https://github.com/chirag127/userscript-install-guide).
