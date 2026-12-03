import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

test('catalog includes every script, canonical install links, and shared footer', () => {
  const root = fileURLToPath(new URL('../', import.meta.url));
  execFileSync(process.execPath, ['scripts/build-catalog.mjs'], { cwd:root });
  const read = path => readFileSync(new URL('../' + path, import.meta.url), 'utf8');
  const before = read('README.md');
  const index = read('dist/index.html');
  const dirs = readdirSync(new URL('../scripts/', import.meta.url), { withFileTypes:true }).filter(entry => entry.isDirectory());
  for (const dir of dirs) {
    const names = readdirSync(new URL('../scripts/' + dir.name + '/', import.meta.url));
    const script = names.find(name => name.endsWith('.user.js'));
    if (!script) continue;
    assert.ok(before.includes('./scripts/' + dir.name + '/'), dir.name);
    assert.ok(index.includes('./s/' + dir.name + '.html'), dir.name);
    assert.ok(read('dist/s/' + dir.name + '.html').includes('class="hire-me wrap"'));
    assert.equal(read('dist/scripts/' + dir.name + '/' + script), read('scripts/' + dir.name + '/' + script));
  }
  assert.ok(index.includes('mailto:chirag@oriz.in'));
  assert.ok(index.includes('/scripts/x-not-interested/x-not-interested.user.js'));
  execFileSync(process.execPath, ['scripts/build-catalog.mjs'], { cwd:root });
  assert.equal(read('README.md'), before, 'catalog generation must be idempotent');
});
