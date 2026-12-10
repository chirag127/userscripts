---
sidebar:
  label: FAQ
title: YouTube AI Companion FAQ
description: Common questions about the YouTube AI Companion userscript, answered from its code and documentation.
---

## Is it free?

The script itself is free and MIT licensed. The AI provider is your choice. The default is a g4f server you run yourself. g4f provider availability, sign-in needs, limits and costs vary, and keyless access is not guaranteed. An optional key means the script can leave it out, not that the endpoint accepts requests without one.

## Does the script install or run g4f for me?

No. You must run a g4f server at `http://localhost:1337/v1` yourself, or add another OpenAI-compatible endpoint in Settings.

## Is my transcript kept local if I use localhost g4f?

Not always. A localhost g4f server is a gateway. Its selected upstream provider may receive the transcript and question.

## When is data sent?

Only after you tick the sharing consent box and start an AI action. Then the transcript cues, your question and, for Chat, earlier turns go to each enabled provider in order, until one succeeds. If a reply fails a check, the same data may go to the next provider too.

## Where are my API keys stored?

In the userscript manager's storage, under a key named for the exact endpoint. They are never written to YouTube localStorage. Manager backup or sync may include them. A key is never sent to a different fallback endpoint.

## Can it skip sponsors automatically?

Yes, but only if you opt in. Set the category to "Automatically skip local suggestions" and set "Automatic playback owner" to "Companion". It does not skip during ads. The AI can misclassify content, so review the risk first. The default is manual skip after review.

## Does it send anything to SponsorBlock?

No. Suggestions are local AI output, not community data. The script has no submission or vote features and makes no requests to SponsorBlock or DeArrow.

## Will it work alongside the SponsorBlock extension?

This is not tested. By default the playback owner is "SponsorBlock / other extension", so the companion does not auto-skip. If you choose "Companion", turn off other automatic skipping first.

## Why was my long video refused?

The script refuses transcripts over 180,000 serialized characters. It does not cut them. Import a shorter excerpt. Nothing is sent when this happens.

## Can I trust the answers?

Each claim must cite cue IDs that exist in the transcript, and segments must be covered by their cited cues. These checks confirm structure and timing only. They do not prove that a claim is true. Click the timestamps and check the cited text.

## Are my results saved?

No. Transcripts, results and chat stay in page memory. They are lost when you close or reload the page. While the page stays open, the transcript, chat and most results are kept per video. Segments results are cleared when you navigate away from a video.

## Can it find visual intros, credits or music?

Not reliably. It works from transcript text only, and the model is told not to infer visual intros, credits, silence or music.

## Which caption formats can I import?

WebVTT, SRT, and JSON arrays of objects with `start` and `end` in seconds and `text`.
