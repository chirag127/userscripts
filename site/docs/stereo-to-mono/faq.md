---
sidebar:
  label: FAQ
title: StereoToMono FAQ
description: Answers to common questions about the StereoToMono userscript, taken from its code and docs.
---

## Is mono on as soon as I install it?

No. Mono is off by default. Choose "StereoToMono — Toggle mono" in your userscript manager menu to turn it on.

## Does it remember my choice?

No. The on or off state lives only in memory. It resets when the page reloads, so you turn it on again on each page load.

## Which sites does it work on?

It loads on every page (`@match *://*/*`). It works on any `<video>` or `<audio>` element in the page itself. YouTube embed pages (`https://www.youtube.com/embed/*`) are excluded.

## Does it work on embedded players such as YouTube embeds or SoundCloud widgets?

Those players run inside iframes. The README says they are outside the script's scope and were not tested.

## Does it handle videos that load after the page opens?

Yes, while mono is on. A `MutationObserver` watches the page and builds a mono chain for each new `<video>` or `<audio>` element. It also cleans up when an element is removed.

## How does it make the sound mono?

It sends each element's audio through a Web Audio `GainNode` set to one channel (`channelCount = 1`, `channelCountMode = 'explicit'`). The original element is muted, and the mono mix plays instead.

## What happens to my muted videos?

The script saves each element's muted state when it first handles it. When you turn mono off, or when the element leaves the page, it puts that state back.

## Does it collect or send any data?

No. It stores nothing and makes no network requests. Your userscript manager checks GitHub for updates.

## Which userscript managers are supported?

Tampermonkey, Violentmonkey and ScriptCat.

## Are there any settings or keyboard shortcuts?

No. There are no settings and no keyboard shortcut. The only control is the menu command.

## Why does turning mono off not remove the audio chain?

A browser allows only one `MediaElementAudioSourceNode` per element. If the script removed the chain, it could not build it again for that element. So it keeps the chain and sets its gain to 0.

## What license is it under?

MIT.
