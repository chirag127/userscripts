---
sidebar:
  label: FAQ
title: FAQ
description: Common questions about the Instagram Reel and Post Downloader userscript, answered from its code.
---

## Do I need to be logged in to Instagram?

The script calls Instagram's media API with your current browser session and your `csrftoken` cookie. The media must be public or from an account you follow. Private posts fail with `media info failed (401/404)`.

## Does it download every image in a carousel?

Yes. For a carousel it lists each item in the post, in order, with a 1-based index. **Download all + JSON** saves each one, then the sidecar JSON.

## Which quality does it pick?

For an image it picks the candidate with the largest width times height. For a video it uses the first entry in `video_versions`, which is the playable MP4.

## Is the audio saved with the video?

The video is saved from `video_versions[0].url`, which is the playable MP4. The script does not download or merge a separate audio file.

## What is the sidecar JSON for?

It keeps attribution next to your files. It holds the shortcode, media id, author, post link, post time, caption, the media list and the time you saved it. A full download always includes it.

## Why do downloads sometimes open in a new tab?

The script first tries to fetch the file and save it directly. If that fails, for example because the CDN does not allow it, it opens the file in a new tab. You can save it from there.

## Does it send my data anywhere?

No. It sends nothing to the author or to any analytics service. It only calls Instagram's own API and the Instagram media links that Instagram returns. Your userscript manager may check GitHub for updates.

## Does it store anything in my browser?

No. It uses no local storage and writes no cookies. The loaded data and the log stay in the page until you reload it. Files you download stay on your device.

## Does it like, save or follow anything?

No. The script only reads. Downloading does not notify the author.

## Why does the panel not reload when I go back to the same post?

The script only loads a post when its shortcode changes. This avoids repeat loads while Instagram redraws the page. Press **Load** to refresh the same post.

## Can I use the keyboard shortcuts while typing?

No. `Alt+D` and `Esc` are ignored while the focus is in a text field, text area, select box or editable text.

## Are there any settings?

There is no settings screen. The script has two constants at the top: `APP_ID` for the `x-ig-app-id` header, and `B64` for the shortcode alphabet.
