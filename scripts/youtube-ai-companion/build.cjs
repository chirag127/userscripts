'use strict';
const fs = require('node:fs');
const path = require('node:path');
const header = `// ==UserScript==
// @name         YouTube AI Companion
// @namespace    https://github.com/chirag127/youtube-ai-companion-userscript
// @version      0.1.0
// @description  Transcript-grounded summaries, chat, and reviewed AI segment suggestions.
// @license      MIT
// @match        https://www.youtube.com/*
// @run-at       document-idle
// @grant        GM_getValue
// @grant        GM_setValue
// @grant        GM_xmlhttpRequest
// @grant        GM_registerMenuCommand
// @connect      localhost
// @connect      127.0.0.1
// @downloadURL  https://raw.githubusercontent.com/chirag127/userscripts/main/scripts/youtube-ai-companion/youtube-ai-companion.user.js
// @updateURL    https://raw.githubusercontent.com/chirag127/userscripts/main/scripts/youtube-ai-companion/youtube-ai-companion.user.js
// @homepageURL  https://github.com/chirag127/userscripts/tree/main/scripts/youtube-ai-companion
// @supportURL   https://github.com/chirag127/userscripts/issues
// ==/UserScript==
`;
const source = header + '\n(function () {\n' + ['providers.js', 'transcript.js', 'app.js'].map(name => fs.readFileSync(path.join(__dirname, name), 'utf8')).join('\n') + '\n})();\n';
fs.writeFileSync(path.join(__dirname, 'youtube-ai-companion.user.js'), source);
console.log('Built youtube-ai-companion.user.js');
