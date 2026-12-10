---
sidebar:
  label: FAQ
title: TabSync Notes FAQ
description: Common questions about TabSync Notes, answered from its source code.
---

## Does TabSync Notes put anything on the page when I am not using it?

No. The panel and its stylesheet are added only when you open the panel or a status message shows. Closing the panel removes it from the page.

## Which userscript managers does it support?

ScriptCat, Tampermonkey and Violentmonkey. ScriptCat is recommended. It adds two settings toggles in its popup. Other managers run the script with the default settings.

## Do my notes leave my computer?

The script makes no network requests. Notes are stored in the userscript manager's storage in your browser profile. They leave storage only when you copy them, when a local system notification shows part of one, or when you open a note's URL.

## Why does the tab where I saved a note not show a notification?

On purpose. The manager marks changes that come from another tab as remote. Only remote changes can raise a system notification. The tab you acted in shows a short in-page message instead.

## How do I turn off notifications?

In ScriptCat, switch off "Notify on notes from other tabs" in the popup. Other managers do not show this toggle, so notifications stay on.

## Can I edit a note after saving it?

No. Note cards offer Copy, Pin or Unpin, Open and Delete. To change a note, copy it, save a new one, and delete the old one.

## Is there a way to delete all notes at once?

The panel has no delete-all button. Delete notes one by one, or clear the script's storage in your userscript manager.

## Is there a size limit on a note?

Yes. Note text is trimmed and capped at 20,000 characters.

## What does "Save this page as a note" save?

The page title, a new line, then the page URL. The note also records the URL, title, hostname and time.

## Can I import notes from a JSON export?

No. Export JSON copies your notes to the clipboard, but the script has no import action.

## Does it work inside iframes or on local files?

No. It runs only in the top-level page, and only on `http` and `https` addresses.

## Why does Alt+Shift+N do nothing while I type?

The shortcut is ignored while focus is in an input, text area, select box or editable area. This keeps it from firing while you type. In the panel's own text box, press Esc to close the panel.
