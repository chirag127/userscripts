---
sidebar:
  label: FAQ
title: YouTube AI Navigator FAQ
description: Common questions about the YouTube AI Navigator userscript, answered from its code and documentation.
---

## How do I open it?

Choose **Open YouTube AI Navigator** from your userscript manager menu, or press `Alt+Shift+Y` on a YouTube page. You can change the shortcut in Settings. Nothing is injected on the YouTube page until you do. The view is full-page. Press `Escape` or **Close** to restore the page, its scroll position and focus.

## When is my data sent to an AI provider?

Only after you tick the sharing consent box and start an AI action, such as a summary or a chat question. The transcript, video metadata, comments and your questions then go to the providers you enable. Fallback may send the same request to more than one provider.

## Where are my API keys kept?

In your userscript manager's storage (`GM_getValue` and `GM_setValue`) on your device. They are never written to YouTube's `localStorage` and never included in exported settings JSON. A manager with sync may copy its storage to your other browsers.

## Do I need an API key?

No. Without a key the script uses the keyless Pollinations provider. You can add your own Gemini key, use the shared yt-core settings, run a local g4f server at `http://localhost:1337/v1`, or add other OpenAI-compatible endpoints. Providers are tried in order. Keyless providers can be slow, rate limited or unavailable.

## Why are auto-skip and auto-like off by default?

They change playback or your account without asking each time. Automatic segment skipping could skip content you wanted, and the Auto-Liker acts on your YouTube account. Gemini audio transcription is also off by default, because it uploads the audio stream. Turn each one on in Settings if you want it.

## How is it different from YouTube AI Companion?

YouTube AI Companion is a smaller, transcript-grounded tool. It talks to g4f and OpenAI-compatible endpoints you configure, links every claim to transcript cues, and suggests segments for review. YouTube AI Navigator ports the YouTube AI Navigator browser extension. It adds Gemini and keyless Pollinations, comment analysis, SponsorBlock and DeArrow lookups, reference APIs, history and a full-page view. You can install either one, or both.
