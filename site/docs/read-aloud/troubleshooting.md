---
sidebar:
  label: Troubleshooting
title: Read Aloud troubleshooting
description: Fixes for common Read Aloud problems, browser and platform notes, and how to report a bug.
---

## The reader does not open

- Check that the script is installed and enabled in your userscript manager.
- Reload the page after installing.
- The script runs only on `http` and `https` pages, in the top frame. It does not run inside iframes.
- Use the manager menu command **Open Read Aloud**. There is no on-page button.
- Alt+R does nothing while focus is in a text field or editable area. Click elsewhere on the page first. Do not hold Ctrl, Shift or Meta with it.

## "No article text found"

The extractor could not find readable text. This can happen on unusual layouts, paywalls, PDFs, canvas text, content inside iframes or closed shadow roots, or content that has not loaded yet.

- Select the text on the page, then choose Load selection.
- Or paste the text into **Paste text / manual fallback** and click Load pasted text.
- Wait for the page to finish loading, then load the article again.

## The extracted text is missing parts or has extra parts

- Code, image captions and written URLs are skipped by default. Turn off Skip code, Skip captions or Skip written URLs, then load the text again.
- Blocks with class or id names like ad, promo, comments, newsletter or related-posts are removed. If real content uses those names, use selection or paste instead.
- Only inline `display: none` and `visibility: hidden` styles are detected. Content hidden only by a stylesheet may still be extracted. Review the text before playing.

## YouTube or a video page shows no text

This is expected. Video pages are not read as articles and no transcript is generated. Select text or paste it instead.

## "Selected voice is unavailable or still loading"

Your saved voice is not in the browser's current list. Voices often load a moment after the page.

- Wait a few seconds and press Play again.
- Or choose **Automatic** in Browser voice.
- If the voice was removed from your system, pick another.

## "Speech timed out"

A chunk did not finish within 45 seconds, so the watchdog stopped playback.

- Press Play to retry the paragraph.
- Try another voice. Remote voices may need a network connection; a voice labelled local runs on your device.

## "Speech error" or "Browser could not start speech"

- Press Play to retry.
- Choose another voice.
- Browser restrictions or unavailable voices can block speech. The error is shown in the status line so you can retry.

## "Browser speech is unavailable"

Your browser does not offer the `speechSynthesis` API to the page. Try a supported browser with operating system voices turned on.

## "Storage unavailable; settings apply to this tab only"

The userscript manager could not save your settings. They will work in this tab but will not be kept.

## Playback stopped by itself

- Changing a setting stops playback. Press Play to continue.
- Leaving the page, a URL change in a single-page app, or hiding the page stops playback.
- The sleep timer may have ended. The status line says "Sleep timer: stopped." Pausing does not pause the timer.

## The page content changed but the reader still shows old text

If a single-page app changes content without changing the URL, the script does not notice. Stop and click Load article again.

## Resume does not work

- Turn on **Remember paragraph locally for this content** before reading.
- Resume needs the same page URL and the same extracted text. If the page text changed, or skip options changed, it starts from the top.
- The saved position is cleared when you finish reading.

## Browser and platform notes

- Voice lists, quality and pronunciation differ by browser, operating system and installed voice packs. Natural voices and language packs are not available on every platform.
- Voices labelled remote, and Automatic, may need a network connection and may send text to the browser vendor.
- The reader follows your system light or dark setting.
- Tampermonkey, Violentmonkey and ScriptCat are supported targets, but not all of them were tested live for version 1.2.0.
- With some managers, URL changes in single-page apps are found by polling, with up to a 500 ms delay.
- Other audio on the page is not managed. Page scripts can share the browser speech queue.

## Report a bug

Open an issue at [github.com/chirag127/read-aloud-userscript/issues](https://github.com/chirag127/read-aloud-userscript/issues).

Include:

- The script version (shown in your userscript manager; current is 1.2.0).
- Your browser, operating system and userscript manager.
- The page URL, if it is public.
- The voice you chose and whether it was local or remote.
- The exact status message shown in the reader.
- Steps to reproduce the problem.
