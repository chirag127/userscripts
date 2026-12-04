import test from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { readFileSync } from 'node:fs';
import { scriptInventory } from '../scripts/script-inventory.mjs';

const root = fileURLToPath(new URL('../', import.meta.url));
const git = args => execFileSync('git', args, { cwd: root, encoding: 'utf8' }).trim();

test('every maintained script is a pinned submodule with its declared upstream', () => {
  const entries = scriptInventory();
  const files = git(['ls-files', '--stage', '--', 'scripts/']).split('\n');
  const gitlinks = new Map(files.filter(line => line.startsWith('160000 ')).map(line => {
    const [record, path] = line.split('\t');
    return [path, record.split(' ')[1]];
  }));
  assert.equal(gitlinks.size, entries.length);
  for (const entry of entries) {
    assert.match(gitlinks.get(entry.path) || '', /^[0-9a-f]{40,64}$/, entry.path);
    assert.equal(git(['config', '-f', '.gitmodules', `submodule.${entry.path}.url`]), entry.repository + '.git');
    assert.equal(git(['-C', entry.path, 'rev-parse', 'HEAD']), gitlinks.get(entry.path));
  }
  const manifest = JSON.parse(readFileSync(new URL('../docs/script-repositories.json', import.meta.url), 'utf8'));
  for (const retired of manifest.mergedScripts) {
    assert.ok(entries.some(entry => entry.slug === retired.replacement));
    assert.ok(!files.some(line => line.includes(`\tscripts/${retired.slug}/`)), retired.slug);
  }
});
