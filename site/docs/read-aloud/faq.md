---
sidebar:
  label: FAQ
title: Read Aloud FAQ
description: Common questions about the Read Aloud userscript, answered from its source code and README.
---

## Is Read Aloud free?

Yes. It uses only the voices your browser and operating system provide through the `speechSynthesis` API. It needs no API key, paid provider or backend. Version 1.1.0 removed the old optional Azure provider.

## Why do I not see a button on the page?

That is by design. Version 1.2.0 removed the floating launcher. Open the reader from your userscript manager menu with **Open Read Aloud**, or press Alt+R.

## Does it change the page I am reading?

No. It extracts text from a detached copy of the page. It never hides, moves or rewrites the page's own content. Closing the reader restores your focus and scroll position.

## Does it send my text anywhere?

The script itself makes no network requests. The text goes to your browser's speech engine. If you pick a voice labelled remote, or use Automatic and the browser's default is remote, the browser or its voice vendor may send the text to its servers. Pick a voice labelled local for speech made on your device.

## What does it save?

It saves your preferences: speed, pitch, volume, voice, language tag, skip options, the Remember setting and sleep minutes. If Remember is on, it also saves a fingerprint of the page URL and text plus a paragraph number. It never saves article text, selected text, pasted text or audio. It has no telemetry.

## Why does the voice sound robotic?

Voice quality depends on your browser, operating system and installed voice packs. Try the other voices in the list. Names with "natural" or "neural" are preferred by Automatic, but they are only hints. You can also install a free voice or language pack from your operating system, or try another browser, then reload the page.

## Why can my browser's own reader use voices that this script cannot?

A browser's built-in reader may have voices that it does not expose to userscripts. The script cannot install voices or unlock that private voice list.

## Can it read YouTube videos?

No. On YouTube and on video pages without an article, it does not treat the page as an article. It does not generate transcripts. You can select text on the page or paste text instead.

## Can I start from the middle?

Yes. Click any paragraph in the reader to start there. You can also use Previous paragraph and Next paragraph.

## Can it remember where I stopped?

Yes, if you turn on **Remember paragraph locally for this content**. Next time you load the same page with the same text, it starts at the beginning of the last paragraph you reached. Only the latest position is kept.

## Why did playback stop when I changed a setting?

Any setting change stops playback so the next start uses the new value. Press Play to continue. Skip options apply only after you load the text again.

## Does it work in every language?

It works with any language your browser has a voice for. Set the language tag, such as `en-US` or `hi-IN`. If left blank, it uses the page's declared language, or `en-US`.

## Can I export the audio?

No. Audio export, OCR, translation and background reading across tabs are not included.
