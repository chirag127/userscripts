# X — Not interested quick button

[Install](https://raw.githubusercontent.com/chirag127/userscripts/main/scripts/x-not-interested/x-not-interested.user.js) in ScriptCat, Tampermonkey, or Violentmonkey.

Adds a sad-face **Not interested** button beside each post's More menu. On narrow screens, the button shows only the icon; its accessible label and tooltip retain the full action name. New posts receive buttons as the feed loads.

Clicking opens that post's native X menu and selects **Not interested in this post**. X handles feedback and any native undo. The script makes no direct API requests and never submits feedback until you click its button.

Requires X's English menu text. Some posts, including your own posts, may not offer this action. If unavailable, a notice appears and the More menu remains available. Close any existing menu before using the shortcut. Further pointer or keyboard input cancels a pending shortcut, preventing a delayed action on another menu.
