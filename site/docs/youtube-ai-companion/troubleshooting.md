---
sidebar:
  label: Troubleshooting
title: Troubleshooting YouTube AI Companion
description: Likely problems with the YouTube AI Companion userscript, how to fix them, platform notes and how to report a bug.
---

## The "Video companion" button does not appear

- The panel shows only on watch pages, where the URL has a `v=` video ID. It hides on other YouTube pages.
- It sits at the top of the right sidebar, or below the video if the sidebar is missing.
- Check that the script is installed and enabled in your userscript manager.

## "Could not read transcript. Open Show transcript on YouTube, or import captions."

- Open the video's transcript on YouTube first, then click "Read open transcript".
- If the video has no transcript, import VTT, SRT or JSON captions instead.
- The reader takes only the cues present on the page. Check the cue count and the last cue's timing.

## "Load a transcript first."

Load cues on the Transcript tab before you run an AI action. Each video needs its own transcript.

## "Confirm transcript sharing before running AI."

Tick the sharing consent box. It clears when you change video, load a new transcript, save providers or replace a key.

## "Transcript exceeds this release’s request limit."

The transcript is over 180,000 serialized characters. Import a shorter excerpt. Nothing was sent.

## "No provider succeeded."

The message lists each provider with either `HTTP <code>` or "Request or response validation failed". Try these fixes:

- Check that your g4f server is running at the endpoint you set, for example `http://localhost:1337/v1`.
- Check that at least one provider is enabled.
- For an OpenAI-compatible endpoint, check the model name and the API key.
- If the endpoint needs a key, add it in the "API key (optional)" field and click "Replace key for ...".
- A custom host may need network approval in your userscript manager. The script lists only `localhost` and `127.0.0.1` under `@connect`.
- Redirects are refused. Use the final endpoint URL.
- Requests time out after 90 seconds.
- "Validation failed" can mean the reply was empty, truncated, not valid JSON, or cited unknown cues or invalid segment bounds. Try again or try another model.

## Provider settings will not save

The status line shows the reason:

- "Use HTTPS, or HTTP on loopback only." Plain HTTP works only for `localhost`, `127.0.0.1` and `[::1]`.
- "Use an endpoint without credentials, query, or fragment." Remove any user name, password, `?` query or `#` fragment from the URL.
- "Provider IDs must be unique and nonempty." Give each provider a different name.
- "Choose a model for each custom provider." OpenAI-compatible providers need a model.
- "Unknown provider type." Use `g4f` or `openai` in the JSON.
- "Configure at least one provider." The list cannot be empty.

Save edits before you move a provider up or down.

## "No seekable video at this timestamp."

Seeking is blocked when an ad is playing, when the video changed, or when the time is past the video's length. Wait for the ad to end, or reload the transcript for the current video.

## Skip button is greyed out

In manual mode, tick "I reviewed this segment and its evidence" first.

## Automatic skip does nothing

- Set the category to "Automatically skip local suggestions".
- Set "Automatic playback owner" to "Companion".
- Run the Segments tab for this video. Auto-skip uses only Segments results.
- Auto-skip does not run during ads, while paused or while seeking.
- Chapter, Highlight and Exclusive access are never skipped.

## Markers do not show on the timeline

- Run the Segments tab first. Markers come only from Segments results.
- Categories set to Disabled have no marker.
- Markers clear when you navigate to another video.

## Results vanished

Results, transcripts and chat live in page memory only. A reload or closed tab removes them. Results from before a video change or a new transcript are dropped.

## Browser and platform notes

- The script targets ScriptCat. It is a development preview and has not been fully verified in a real ScriptCat installation.
- It runs only on `https://www.youtube.com/*`.
- It needs the `GM_getValue`, `GM_setValue`, `GM_xmlhttpRequest` and `GM_registerMenuCommand` grants.
- The panel follows YouTube's dark theme.

## Report a bug

Open an issue at `https://github.com/chirag127/youtube-ai-companion-userscript/issues`.

Include the script version (0.1.0 or later), your userscript manager and browser, the provider type, and the exact status message. Do not include API keys, authorization headers, private transcripts or raw provider responses.
