import { readFileSync, existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { join } from 'node:path';

const root = fileURLToPath(new URL('../', import.meta.url));
export function scriptInventory() {
  const manifest = JSON.parse(readFileSync(join(root, 'docs/script-repositories.json'), 'utf8'));
  const slugs = new Set();
  const repositories = new Set();
  for (const entry of manifest.scripts) {
    if (!/^[a-z0-9-]+$/.test(entry.slug) || entry.path !== `scripts/${entry.slug}` || slugs.has(entry.slug)) {
      throw new Error(`Invalid or duplicate script entry: ${entry.slug}`);
    }
    slugs.add(entry.slug);
    if (!/^[a-z0-9-]+\.user\.js$/.test(entry.file) || !/^https:\/\/github\.com\/chirag127\/[a-zA-Z0-9_-]+$/.test(entry.repository)) {
      throw new Error(`Invalid artifact or repository: ${entry.slug}`);
    }
    if (repositories.has(entry.repository) || !/^[a-zA-Z0-9._/-]+$/.test(entry.branch) || entry.branch.includes('..')) {
      throw new Error(`Duplicate repository or invalid branch: ${entry.slug}`);
    }
    repositories.add(entry.repository);
    if (!existsSync(join(root, entry.path, entry.file))) {
      throw new Error(`Missing ${entry.path}/${entry.file}. Run: git submodule update --init -- scripts/${entry.slug}`);
    }
  }
  if (!slugs.size) throw new Error('Script inventory must not be empty');
  return manifest.scripts;
}

export const installUrl = entry => `${entry.repository.replace('https://github.com/', 'https://raw.githubusercontent.com/')}/${entry.branch}/${entry.file}`;
