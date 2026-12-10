---
sidebar:
  label: FAQ
title: LinkedIn Viewed Capture FAQ
description: Common questions about LinkedIn Viewed Capture, answered from the source code.
---

## Does it show viewers that LinkedIn hides behind Premium?

No. The free tier shows only a recent slice of viewers. The script reads what LinkedIn renders on the page and nothing more.

## Does it send my data anywhere?

No. The script makes no fetch, XMLHttpRequest or other network calls. Files are saved only when you press CSV or JSON. URLs go to the clipboard only when you press Copy.

## Does it change anything on my LinkedIn account?

No. It only reads the page and scrolls it. It never writes to your account.

## Where are the captured rows stored?

In page memory only. The script uses `@grant none` and no localStorage, IndexedDB, cookies or userscript storage. Reloading or closing the page clears the rows. Export before you leave.

## Why does it scroll the page by itself?

The viewer list is virtualised. Cards exist only after you scroll to them. The script scrolls by 80% of the window height per step so that each card renders and can be read.

## When does the capture stop?

When you press Stop, or after 6 idle rounds in a row. A round is idle when it adds no new rows and the page height has not changed.

## Why is there a pause between scroll steps?

Each step waits a random 420 to 720 ms. This keeps the work paced and gives LinkedIn time to render new cards.

## Can I change the speed, the idle limit or the file names?

No. The script has no settings. These values are fixed in the code.

## What does each field in the export mean?

- `url`: the profile link with the query string removed.
- `name`: the link text, or the first line of the card text.
- `detail`: lines 2 and 3 of the card text, joined with " · ".

## Why does the panel show only 250 rows?

The panel lists only the latest 250 rows, newest first. The exports and Copy include every captured row.

## If I close the panel, do I lose my rows?

No. Closing the panel keeps the rows in memory. Open it again with the chip or Alt+V and they are still there, until the page reloads.

## Why are there two .user.js files in the repository?

`li-viewed-capture.user.js` is the product and the install and update address. `li-viewed-capture-userscript.user.js` is a byte-identical copy. Install the first one.
