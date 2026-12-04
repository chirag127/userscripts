import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync, readdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { resolve, dirname, join } from 'node:path';
import { execFileSync } from 'node:child_process';
import { Script } from 'node:vm';
import { parseMetadata } from '../scripts/validate-userscripts.mjs';
import { scriptInventory, installUrl } from '../scripts/script-inventory.mjs';

const root = fileURLToPath(new URL('../', import.meta.url));
const raw = 'https://raw.githubusercontent.com/chirag127/userscripts/main/';
// Node propagates its test-child marker; nested CLI suites must start a fresh runner.
const childEnv = { ...process.env };
delete childEnv.NODE_TEST_CONTEXT;

test('migrated scripts are installable from canonical paths with available pinned dependencies', () => {
  const destinations = new Set();
  for (const repository of scriptInventory()) {
    const entry = { destination: `${repository.path}/${repository.file}` };
    assert.ok(!destinations.has(entry.destination), entry.destination);
    destinations.add(entry.destination);
    const file = resolve(root, entry.destination);
    const source = readFileSync(file, 'utf8');
    assert.doesNotThrow(() => new Script(source), entry.destination);
    const meta = parseMetadata(source);
    assert.equal(meta['@downloadURL'][0], installUrl(repository));
    assert.equal(meta['@updateURL'][0], installUrl(repository));
    assert.ok(existsSync(join(dirname(file), 'README.md')), entry.destination);
    for (const requirement of meta['@require'] || []) {
      if (requirement.startsWith(raw)) {
        const dependency = join(root, requirement.slice(raw.length));
        assert.ok(existsSync(dependency), requirement);
        assert.doesNotThrow(() => new Script(readFileSync(dependency, 'utf8')));
      }
      assert.ok(!requirement.includes('chirag127/yt-core-lib/'), requirement);
    }
  }
});

test('migrated Companion unit suite remains integrated', () => {
  const cwd = join(root, 'scripts/youtube-ai-companion');
  const files = readdirSync(join(cwd, 'tests')).filter(name => name.endsWith('.test.cjs'));
  const output = execFileSync(process.execPath, ['--test', '--test-reporter=tap', ...files.map(name => join('tests', name))], { cwd, env: childEnv, encoding: 'utf8', timeout: 30000 });
  assert.match(output, /^# pass [1-9][0-9]*$/m);
});

test('migrated Top1000Repos sync contract remains integrated', () => {
  execFileSync(process.execPath, ['test_sync.cjs'], { cwd: join(root, 'scripts/top1000repos-hide'), env: childEnv, encoding: 'utf8', timeout: 30000 });
});
