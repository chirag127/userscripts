#!/usr/bin/env node
// Resumable, explicit phases for the 2026 standalone-repository migration.
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
const root = fileURLToPath(new URL('../', import.meta.url));
const stage = process.env.USERSCRIPTS_MIGRATION_STAGE;
if (!stage || !path.isAbsolute(stage)) throw new Error('Set USERSCRIPTS_MIGRATION_STAGE to an absolute staging directory');
const phase = process.argv[2];
const run = (cmd, args, cwd = root) => execFileSync(cmd, args, { cwd, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'], timeout: 180000 }).trim();
const git = (args, cwd) => run('git', args, cwd);
const manifestPath = path.join(root, 'docs/script-repositories.json');
const retired = ['youtube-dislike-and-next-shortcut', 'youtube-dislike-shortcut', 'youtube-like-and-next-shortcut', 'youtube-nav-shortcuts', 'youtube-next-video-shortcut', 'youtube-prev-video-shortcut', 'youtube-reaction-shortcuts'];
fs.mkdirSync(stage, { recursive: true });
if (phase === 'plan') {
  if (fs.existsSync(manifestPath)) throw new Error('Plan already exists');
  const repos = JSON.parse(fs.readFileSync(process.argv[3], 'utf8').replace(/^\uFEFF/, ''));
  const old = JSON.parse(fs.readFileSync(path.join(root, 'docs/migration-manifest.json'), 'utf8'));
  const scripts = fs.readdirSync(path.join(root, 'scripts'), { withFileTypes: true }).filter(d => d.isDirectory() && !retired.includes(d.name)).map(d => {
    const slug = d.name;
    const file = fs.readdirSync(path.join(root, 'scripts', slug)).find(f => f.endsWith('.user.js'));
    if (!file) throw new Error(`Missing artifact: ${slug}`);
    const source = old.scripts.find(s => s.destination === `scripts/${slug}/${file}`);
    const name = source?.sourceRepository?.match(/github\.com\/chirag127\/([^/]+?)(?:\.git)?$/)?.[1] || `${slug}-userscript`;
    const existing = repos.find(r => r.name === name);
    return { slug, path: `scripts/${slug}`, file, repository: `https://github.com/chirag127/${name}`, branch: existing?.defaultBranchRef?.name || 'main', reused: Boolean(existing), archived: existing?.isArchived || false };
  });
  fs.writeFileSync(manifestPath, JSON.stringify({ schemaVersion: 1, scripts, mergedScripts: retired.map(slug => ({ slug, replacement: 'yt-hotkeys' })) }, null, 2) + '\n');
  console.log(JSON.stringify({ scripts: scripts.length, reused: scripts.filter(s => s.reused).length, create: scripts.filter(s => !s.reused).length, merged: retired }));
  process.exit(0);
}
const manifest = JSON.parse(fs.readFileSync(manifestPath, 'utf8'));
for (const entry of manifest.scripts) {
  const dir = path.join(stage, entry.slug);
  const stateFile = path.join(stage, `${entry.slug}.json`);
  const state = fs.existsSync(stateFile) ? JSON.parse(fs.readFileSync(stateFile, 'utf8')) : {};
  const save = () => fs.writeFileSync(stateFile, JSON.stringify(state, null, 2));
  if (phase === 'prepare') {
    if (state.prepared) continue;
    if (!fs.existsSync(path.join(dir, '.git'))) {
      if (entry.reused) git(['clone', '--branch', entry.branch, entry.repository + '.git', dir]);
      else { fs.mkdirSync(dir, { recursive: true }); git(['init', '-b', entry.branch], dir); git(['remote', 'add', 'origin', entry.repository + '.git'], dir); }
    }
    state.originalCommit = entry.reused ? git(['rev-parse', 'HEAD'], dir) : null;
    state.originalArtifacts = fs.readdirSync(dir).filter(f => f.endsWith('.user.js'));
    state.prepared = true; save();
    console.log(`Prepared ${entry.slug}: ${state.originalArtifacts.join(', ') || 'new repository'}`);
  } else if (phase === 'materialize' || phase === 'publish') {
    if (state.published) continue;
    if (!state.prepared) throw new Error(`Prepare first: ${entry.slug}`);
    const files = git(['ls-files', '--', entry.path]).split('\n').filter(Boolean);
    const canonical = `https://raw.githubusercontent.com/chirag127/${entry.repository.split('/').pop()}/${entry.branch}/${entry.file}`;
    for (const file of files) {
      const relative = file.slice(entry.path.length + 1);
      if (!relative) throw new Error(`Already a gitlink without a completed checkpoint: ${entry.slug}`);
      const dest = path.join(dir, relative);
      fs.mkdirSync(path.dirname(dest), { recursive: true });
      let bytes = fs.readFileSync(path.join(root, file));
      if (/\.(?:js|cjs|mjs|md|json)$/.test(relative)) {
        let text = bytes.toString('utf8');
        text = text.replaceAll(`https://raw.githubusercontent.com/chirag127/userscripts/main/${entry.path}/${entry.file}`, canonical);
        text = text.replaceAll(`https://github.com/chirag127/userscripts/tree/main/${entry.path}`, entry.repository);
        if (relative.endsWith('.user.js') || relative === 'build.cjs') {
          text = text.replace(/^(\/\/\s*@(?:downloadURL|updateURL)\s+).*$/gm, `$1${canonical}`)
            .replace(/^(\/\/\s*@homepageURL\s+).*$/gm, `$1${entry.repository}`)
            .replace(/^(\/\/\s*@supportURL\s+).*$/gm, `$1${entry.repository}/issues`);
        }
        if (relative.endsWith('.md')) {
          text = text.replace(/^> Canonical maintained source:.*\r?\n\r?\n/, '');
          text = text.replaceAll('../../docs/migration-manifest.json', 'https://github.com/chirag127/userscripts/blob/main/docs/migration-manifest.json');
          text = text.replaceAll('../../lib/', 'https://github.com/chirag127/userscripts/blob/main/lib/');
          if (relative === 'README.md') text = `> Maintained in [${entry.repository.split('/').slice(-2).join('/')}](${entry.repository}). [Install](${canonical}) · [Catalog](https://chirag127.github.io/userscripts/)\n\n` + text;
        }
        bytes = Buffer.from(text);
      }
      fs.writeFileSync(dest, bytes);
    }
    if (!fs.existsSync(path.join(dir, 'LICENSE'))) fs.copyFileSync(path.join(root, 'LICENSE'), path.join(dir, 'LICENSE'));
    if (entry.slug === 'youtube-ai-companion') run(process.execPath, ['build.cjs'], dir);
    // Keep every previously shipped root filename working after the URL migration.
    for (const oldName of state.originalArtifacts) {
      if (oldName !== entry.file) fs.copyFileSync(path.join(dir, entry.file), path.join(dir, oldName));
    }
    run(process.execPath, ['--check', entry.file], dir);
    if (phase === 'materialize') { console.log(`Materialized ${entry.slug}`); continue; }
    git(['add', '--all'], dir);
    if (git(['diff', '--cached', '--name-only'], dir)) git(['commit', '-m', 'feat: restore independently maintained userscript and catalog integration'], dir);
    if (!state.remoteReady) {
      if (!entry.reused) {
        const name = `chirag127/${entry.repository.split('/').pop()}`;
        let existing;
        try { existing = JSON.parse(run('gh', ['repo', 'view', name, '--json', 'nameWithOwner,isPrivate'])); }
        catch (error) {
          if (!String(error.stderr).includes('Could not resolve to a Repository')) throw error;
        }
        if (existing) {
          if (existing.nameWithOwner !== name || existing.isPrivate) throw new Error(`Unexpected repository identity: ${name}`);
          // A previous interrupted publication may already have created this remote.
          // Normal push still refuses any incompatible remote history.
        } else run('gh', ['repo', 'create', name, '--public']);
      }
      else if (entry.archived) run('gh', ['repo', 'unarchive', `chirag127/${entry.repository.split('/').pop()}`, '--yes']);
      state.remoteReady = true; save();
    }
    git(['push', 'origin', `HEAD:${entry.branch}`], dir);
    state.commit = git(['rev-parse', 'HEAD'], dir); state.published = true; save();
    console.log(`Published ${entry.slug} ${state.commit}`);
  } else if (phase === 'link') {
    if (state.linked) continue;
    if (!state.published) throw new Error(`Publish first: ${entry.slug}`);
    const dest = path.join(root, entry.path);
    // Remove tracked source files only. Keep ignored dependencies and local extras.
    git(['rm', '-r', '--cached', '--', entry.path]);
    for (const item of fs.readdirSync(dir)) fs.cpSync(path.join(dir, item), path.join(dest, item), { recursive: true, force: true });
    git(['config', '-f', '.gitmodules', `submodule.${entry.path}.path`, entry.path]);
    git(['config', '-f', '.gitmodules', `submodule.${entry.path}.url`, entry.repository + '.git']);
    git(['config', '-f', '.gitmodules', `submodule.${entry.path}.branch`, entry.branch]);
    git(['add', '--', entry.path, '.gitmodules']);
    git(['submodule', 'absorbgitdirs', '--', entry.path]);
    state.linked = true; save();
    console.log(`Linked ${entry.path}`);
  } else throw new Error('Expected plan, prepare, materialize, publish or link');
}
