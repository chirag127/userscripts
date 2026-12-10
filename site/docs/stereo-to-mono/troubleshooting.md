---
sidebar:
  label: Troubleshooting
title: StereoToMono troubleshooting
description: Common problems with the StereoToMono userscript, what causes them, and how to report a bug.
---

## The menu command is missing

- Check that the script is installed and enabled in your userscript manager.
- Check the page address. The script does not run on `https://www.youtube.com/embed/*` pages.
- Reload the page after you install or enable the script.

## Mono turned off after I reloaded the page

This is expected. The script does not save its state. Choose "StereoToMono — Toggle mono" again after each reload.

## The audio in an embedded player is still stereo

Players inside iframes, such as YouTube embeds and SoundCloud widgets, are outside the script's scope. Open the media on its own page if you can.

## One video stays stereo

- The script skips an element when it cannot build an audio chain for it. Open the developer console and look for `[stereo-to-mono] Cannot create graph for`. Debug messages may be hidden by default, so turn on verbose or debug output.
- If a Web Audio source already exists for that element, the browser does not allow a second one. The script then tracks the element without its own mono chain, and still mutes it while mono is on.

## The start of a stream is not mono

The script makes its `AudioContext` only when it first finds media. The README says it may miss the very start of a stream that was already loading.

## Media is silent

The project notes list two possible causes. Neither has been checked in a browser.

- When the page loads, the script builds audio chains for existing media with the gain at 0, even while mono is off. The notes say this is likely to make that media silent until you turn mono on.
- Muting the element may also silence the Web Audio source in some browsers. The notes mark this as a guess.

What you can try:

1. Choose "StereoToMono — Toggle mono" to turn mono on.
2. If you do not want mono on that site, disable the script for that site in your userscript manager and reload the page.

## Browser notes

- The script needs the Web Audio API. It uses `AudioContext`, or `webkitAudioContext` where `AudioContext` is missing.
- If the browser has suspended the `AudioContext`, the script asks it to resume when it handles media.

## Check the console

Open the developer console on the page. The script logs with the prefix `[stereo-to-mono]`:

- `loaded` (debug level) means the script started.
- `enabled` and `disabled` confirm each menu toggle.
- `Cannot create graph for` (debug level) names an element it could not handle, with the error message.

## Report a bug

Open an issue at [github.com/chirag127/stereo-to-mono-userscript/issues](https://github.com/chirag127/stereo-to-mono-userscript/issues).

Include:

- The page address, or a page where the problem happens.
- Your browser and its version.
- Your userscript manager and its version.
- The script version (1.1.2 at the time of writing).
- Any `[stereo-to-mono]` messages from the console.
