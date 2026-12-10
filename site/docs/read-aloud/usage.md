---
sidebar:
  label: Usage
title: Read Aloud usage
description: How to install Read Aloud, open the reader, use every control and setting, and use its keyboard shortcuts.
---

## Install

1. Install a userscript manager such as Tampermonkey, Violentmonkey or ScriptCat.
2. Open the install link: [read-aloud.user.js](https://raw.githubusercontent.com/chirag127/read-aloud-userscript/main/read-aloud.user.js).
3. Accept the permissions in the manager.
4. Reload an ordinary `http` or `https` page.

The script asks for these permissions:

| Permission | Why |
| --- | --- |
| Run on `https://*/*` and `http://*/*` | So it can read any normal page. It runs in the top frame only. |
| `GM_registerMenuCommand` | Adds the reader commands to the manager menu. |
| `GM_getValue` | Reads saved preferences and the optional saved position. |
| `GM_setValue` | Saves preferences and, only when Remember position is on, the latest paragraph. |

Updates come from the same URL through your manager's update check.

## Open the reader

Nothing appears on the page until you open the reader. Use one of these:

- Choose **Open Read Aloud** from the userscript manager menu. This opens the reader but does not start playback.
- Press **Alt+R**. This opens the reader, loads your selection (or the article if nothing is selected) and starts playback.

## Manager menu commands

| Command | Effect |
| --- | --- |
| Open Read Aloud | Opens the reader. Does not play. |
| Read selection / article (Alt+R) | Opens the reader, loads the selection if there is one, otherwise the article, and plays. |
| Pause / resume (Alt+.) | Pauses if playing. Resumes if paused. |
| Stop reading | Stops playback. |

## Read text step by step

1. Open the reader.
2. Choose a source:
   - **Load article** extracts the main article from the page.
   - **Load selection** loads the text you selected. Text selected before you opened the reader is remembered.
   - Expand **Paste text / manual fallback**, paste text into **Text to read (not saved)**, then click **Load pasted text**. Each line becomes a paragraph.
3. Review the title, source and extracted text.
4. Click **Play / resume**, or click any paragraph to start there.
5. Use the playback buttons as needed.
6. Click **Close** or press Escape when done. Playback stops, the reader hides, and your focus and scroll position come back.

If no article text is found, the paste section opens. The status line asks you to select or paste text.

## Playback buttons

| Button | Effect |
| --- | --- |
| Play / resume | Starts from the current paragraph, or resumes after Pause. At the end it starts again from the top. |
| Pause | Pauses speech. |
| Stop | Stops speech and keeps your place. |
| Previous paragraph | Jumps to the previous paragraph and plays. |
| Next paragraph | Jumps to the next paragraph and plays. |
| Any paragraph | Click it to start reading from there. |

The progress bar and the line below it show "Paragraph X of Y" and a percent. The current paragraph is highlighted. A status line reports what is happening and any errors.

## Settings

Expand **Voice, playback and privacy** to see the settings. Every setting is saved in your userscript manager's storage.

Changing any setting stops playback. Press Play to continue with the new value. Skip options apply only after you load the text again.

| Setting | Default | Effect |
| --- | --- | --- |
| Browser voice | Automatic | Pick a voice. Each entry shows its name, language and "local" or "remote". Automatic picks a voice for the language and may use remote synthesis. |
| Language tag (blank = article language) | Blank | A tag such as `en-US` or `hi-IN`. Blank uses the page language, or `en-US` if the page sets none. |
| Speed | 1 | 0.5 to 2. Values outside the range are clamped. |
| Pitch | 1 | 0.5 to 2. |
| Volume | 1 | 0 to 1. |
| Skip code | On | Leaves out `pre` and `code` blocks from extracted articles. |
| Skip captions | On | Leaves out image captions (`figcaption`). |
| Skip written URLs | On | Removes `http` and `https` addresses from the text. |
| Sleep after minutes (0 = off) | 0 | Stops playback after 1 to 180 minutes. |
| Remember paragraph locally for this content | Off | Saves the current paragraph so you can resume on the same page and text later. |

The **Forget saved position** button deletes the saved position and turns Remember off.

### How the voice is chosen

- An explicit voice choice always wins.
- With Automatic, the script looks for voices with the exact language tag, then the same base language. Within that group it prefers names that contain "natural" or "neural". With no match, the browser uses its default for that language.
- If your saved voice is missing, playback stops with a message. It does not switch to another voice silently.

### Sleep timer details

- The timer starts when playback starts.
- Pausing does not pause the timer.
- Stop, any setting change and seeking end the timer. Starting again starts a new timer.

### Resume details

- Resume works only when Remember is on.
- It matches the page URL and the extracted text. If either changes, it starts from the top.
- It resumes at the start of the last paragraph, not mid-sentence.
- The saved position is cleared when you finish reading, turn Remember off or click Forget saved position.

## Keyboard shortcuts

| Shortcut | Action |
| --- | --- |
| Alt+R | If playing or paused, stop. Otherwise open the reader, load the selection or article if nothing is loaded, and play. |
| Alt+. | Pause or resume. |
| Escape | Close the reader and stop. |

Shortcuts do nothing while you type in a text field, select box or editable area. They also ignore held-down key repeats and text being composed with an input method. Alt+R and Alt+. do not work if Ctrl, Shift or Meta is also held.

## Page changes

- Changing the URL in a single-page app stops playback and clears the loaded text. Detection can take up to 500 ms.
- Normal navigation and hiding the page also stop playback.

## Examples

Listen to a news article:

1. Open the article page.
2. Press Alt+R.
3. Press Alt+. to pause and again to resume.

Listen to one part of a page:

1. Select the paragraphs you want.
2. Press Alt+R.

Listen to your own notes in Hindi:

1. Choose Open Read Aloud from the manager menu.
2. Expand Voice, playback and privacy, and set the language tag to `hi-IN`.
3. Expand Paste text / manual fallback, paste the text and click Load pasted text.
4. Click Play / resume.

Fall asleep to a long article:

1. Set Sleep after minutes to 30.
2. Load the article and press Play.
