'use strict';
// Installation remains subject to ScriptCat's own approval policy.
const { spawnSync } = require('node:child_process');
const path = require('node:path');
const fs = require('node:fs');
const local = process.env.LOCALAPPDATA && path.join(process.env.LOCALAPPDATA, 'sctl', 'bin', 'sctl.exe');
const command = process.env.SCTL_BINARY || (local && fs.existsSync(local) ? local : 'sctl');
const artifact = path.resolve(__dirname, '../youtube-ai-companion.user.js');
if (!fs.existsSync(artifact)) throw new Error('Run npm run build first.');
const result = spawnSync(command, ['install', artifact, ...process.argv.slice(2)], { stdio: 'inherit', shell: false });
if (result.error) { console.error(result.error.message); process.exit(1); }
process.exit(result.status ?? 1);
