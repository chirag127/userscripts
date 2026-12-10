---
sidebar:
  label: FAQ
title: YT Queue Restore FAQ
description: Answers to common questions about the YT Queue Restore userscript, based on its code.
---

## I installed it, but I see no +Q button. Why?

The script is off by default. Open **Settings…** in your userscript manager menu on YouTube. Tick **Enable the hover +Q buttons** and press **Save**. The page reloads and the buttons appear on hover.

## Why is it off by default?

The author chose this on purpose. With the feature off, the script draws nothing and attaches no page listeners. Only the Settings menu entry stays, so you can turn it on.

## Does it change or delete anything in my playlists?

No. It writes exactly one thing to YouTube: an add to Watch Later. It never removes, reorders, likes or plays anything, and it does not create playlists.

## Which pages does it work on?

The README lists the home feed, `/results` searches, `/feed/…` pages, channel pages and `/subscriptions`. It does not work on the watch page or on a playlist page. The buttons go on these card types: `ytd-rich-item-renderer`, `ytd-video-renderer` and `ytd-grid-video-renderer`.

## Do I need to be signed in?

Yes. The add uses your own YouTube session. If the script finds no sign-in cookie, it shows "Sign in to YouTube first".

## Can I use it on a touch screen or trackpad?

Yes. Use the **Queue** button on the shared toolbar. It opens a panel with an **Add** button for each card, so you do not need to hover. You can also open the panel from the settings popup with **Open the Watch Later list for this page**.

## Why does the Queue panel show only 40 videos?

The panel lists the first 40 cards on the page to keep it short. If there are more, it says so. Scroll the page to load other cards, then open the panel again.

## Can I move the button to the other corner?

Yes. In Settings, set **Corner the button sits in** to `top-left` or `top-right`. Reload the page to move buttons that are already drawn.

## Can it ask me before each add?

Yes. Turn on **Ask before adding a video**. Each click then shows a dialog with the video title. Press Cancel to skip.

## Will clicking +Q open the video by mistake?

No. The button sits on the thumbnail link, but the script cancels both the press and the click. While the button is hidden, it lets clicks pass through to the thumbnail.

## While scrolling, could +Q add the wrong video?

The script guards against this. YouTube reuses card elements as you scroll. So the script reads the video id from the card at the moment you click, not when it drew the button.

## Does it send my data anywhere?

The add request goes only to YouTube, with the Watch Later list id and the video id. There is no analytics or telemetry. The shared settings popup has an optional AI section. Only if you fill it in and press **Test connection** does a test request go to the endpoint you chose.

## Why does it ask for `GM_xmlhttpRequest` and `@connect *`?

These are for the shared AI section's **Test connection** button in the settings popup. That test can call any endpoint you type in. The Watch Later add itself is a same-site request to YouTube.

## Do I need to install yt-core-lib?

No. The script loads `yt-core-lib` 1.4.0 with `@require`. Your userscript manager downloads it automatically. It is never installed on its own.
