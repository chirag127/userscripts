---
sidebar:
  label: FAQ
title: Per-site scratchpad FAQ
description: Answers to common questions about where notes are stored, how sites are separated, saving, privacy and limits.
---

## Where are my notes stored?

In your userscript manager's local storage, through `GM_setValue`. The note for a site is under the key `scratchpad:<hostname>`. Notes stay in that browser profile and that manager.

## Does the script send my notes anywhere?

No. The script makes no network requests. Your userscript manager may contact `raw.githubusercontent.com` to check for script updates, but that does not include your notes.

## Does the script read the page I am on?

No. It only uses the page's hostname (`location.hostname`) to pick which note to show.

## Do subdomains share a note?

No. Notes are keyed by the full hostname. `docs.example.com` and `blog.example.com` get separate pads. So do `github.com` and `gitlab.com`. The README says this is intentional.

## When is my note saved?

500 ms after your last keystroke. There is no save button.

## How do I open the pad?

Open your userscript manager's menu and choose **Toggle scratchpad**. There is no keyboard shortcut to open it.

## How do I close it?

Press `Esc` while typing in the pad, or choose **Toggle scratchpad** again. Closing does not delete the note.

## Why does the pad open by itself on some sites?

You left it open the last time you were on that site. The script saves an open or closed flag per hostname (`scratchpad-open:<hostname>`). Close the pad to stop it opening.

## How do I delete a note?

Clear the text in the pad and wait half a second. You can also delete the `scratchpad:<hostname>` key in your manager's storage view. In Tampermonkey that is the script's **Storage** tab.

## Are my notes deleted if I uninstall the script?

That depends on your userscript manager. The script does not delete them itself.

## Can I sync notes between browsers or devices?

Not through the script. GM storage is per manager and per profile. The README suggests Tampermonkey's backup to move your data.

## Can I use rich text, change the colors or change the font?

No. It is a plain textarea by design, and there is no settings screen.
