import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { scriptInventory, installUrl } from '../scripts/script-inventory.mjs';
import { Script } from 'node:vm';
import { JSDOM } from 'jsdom';

test('catalog includes every script, canonical install links, and shared footer', () => {
  const root = fileURLToPath(new URL('../', import.meta.url));
  execFileSync(process.execPath, ['scripts/build-catalog.mjs'], { cwd:root });
  const read = path => readFileSync(new URL('../' + path, import.meta.url), 'utf8');
  const before = read('README.md');
  const index = read('dist/index.html');
  for (const entry of scriptInventory()) {
    const dir = { name: entry.slug };
    const script = entry.file;
    assert.ok(index.includes(installUrl(entry)), entry.slug);
    assert.ok(before.includes('./scripts/' + dir.name + '/'), dir.name);
    assert.ok(index.includes('./s/' + dir.name + '.html'), dir.name);
    const detail = read('dist/s/' + dir.name + '.html');
    assert.ok(detail.includes('class="hire-me wrap"'));
    const dom = new JSDOM(detail);
    for (const script of dom.window.document.querySelectorAll('script:not([src]):not([type="text/markdown"])')) {
      assert.doesNotThrow(() => new Script(script.textContent), entry.slug);
    }
    dom.window.close();
    assert.equal(read('dist/scripts/' + dir.name + '/' + script), read('scripts/' + dir.name + '/' + script));
  }
  assert.ok(index.includes('mailto:chirag@oriz.in'));
  assert.ok(index.includes('/x-not-interested-userscript/main/x-not-interested.user.js'));
  assert.ok(index.includes('href="./install.html"'), 'catalog links to the install guide');
  const install = read('dist/install.html');
  assert.ok(install.includes('# Userscript install guide'), 'install page embeds docs/install-guide.md');
  assert.ok(install.includes('class="hire-me wrap"'));
  const installDom = new JSDOM(install);
  for (const script of installDom.window.document.querySelectorAll('script:not([src]):not([type="text/markdown"])')) {
    assert.doesNotThrow(() => new Script(script.textContent), 'install.html');
  }
  installDom.window.close();
  execFileSync(process.execPath, ['scripts/build-catalog.mjs'], { cwd:root });
  assert.equal(read('README.md'), before, 'catalog generation must be idempotent');
});
