// Post-build steps for out/:
// 1. Flatten Next.js 16 RSC segment prefetch folders into the dotted names the client router requests.
// 2. Build the Pagefind search index (out/pagefind/).
// 3. Fail when the output has more than 19,000 files (Cloudflare static asset limit is 20,000).
import { spawnSync } from 'node:child_process';
import { existsSync, readdirSync, readFileSync, renameSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const out = resolve(process.cwd(), 'out');
if (!existsSync(out)) {
  console.error('Missing out/. Run next build first.');
  process.exit(1);
}

function flattenSegments(dir: string): number {
  let moved = 0;
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const full = join(dir, entry.name);
    if (!entry.isDirectory()) continue;
    if (entry.name.startsWith('__next.')) {
      const walk = (current: string, prefix: string): void => {
        for (const child of readdirSync(current, { withFileTypes: true })) {
          const childPath = join(current, child.name);
          const name = `${prefix}.${child.name}`;
          if (child.isDirectory()) walk(childPath, name);
          else {
            renameSync(childPath, join(dir, name));
            moved += 1;
          }
        }
      };
      walk(full, entry.name);
      rmSync(full, { recursive: true, force: true });
    } else if (entry.name !== '_next' && entry.name !== 'pagefind') {
      moved += flattenSegments(full);
    }
  }
  return moved;
}

const flattened = flattenSegments(out);

// pagefind's "exports" has only an ESM entry, so resolve it with import.meta.resolve and step to the runner.
const pagefindBin = join(dirname(fileURLToPath(import.meta.resolve('pagefind'))), 'runner', 'bin.cjs');
if (!existsSync(pagefindBin)) {
  console.error(`postbuild: pagefind runner not found at ${pagefindBin}`);
  process.exit(1);
}
const result = spawnSync(process.execPath, [pagefindBin, '--site', out, '--output-subdir', 'pagefind'], {
  stdio: ['ignore', 'pipe', 'inherit'],
  encoding: 'utf8',
});
if (result.status !== 0) {
  console.error(result.stdout);
  console.error('postbuild: pagefind failed.');
  process.exit(1);
}
const indexed = /Indexed (\d+) pages?/.exec(result.stdout)?.[1] ?? '?';

// Keep every URL of the old Starlight site working: any legacy path with no page in out/
// gets a 302 to its project home (or the site home) in out/_redirects.
const legacyFile = resolve(process.cwd(), 'data', 'legacy-urls.txt');
const redirects: string[] = [];
if (existsSync(legacyFile)) {
  for (const raw of readFileSync(legacyFile, 'utf8').split(/\r?\n/)) {
    const path = raw.trim();
    if (!path.startsWith('/')) continue;
    if (existsSync(join(out, path.slice(1), 'index.html'))) continue;
    const project = path.split('/').filter(Boolean)[0];
    const target = project && existsSync(join(out, project, 'index.html')) ? `/${project}/` : '/';
    redirects.push(`${path} ${target} 302`);
  }
}
if (redirects.length > 0) writeFileSync(join(out, '_redirects'), `${redirects.join('\n')}\n`);

function countFiles(dir: string): number {
  let total = 0;
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const full = join(dir, entry.name);
    total += entry.isDirectory() ? countFiles(full) : 1;
  }
  return total;
}

const MAX_STATIC_FILES = 19_000;
const totalFiles = countFiles(out);
if (totalFiles > MAX_STATIC_FILES) {
  console.error(`Output file count ${totalFiles} exceeds the safety limit (${MAX_STATIC_FILES}).`);
  process.exit(1);
}

console.log(
  `postbuild: flattened ${flattened} RSC segment files; pagefind indexed ${indexed} pages; ${redirects.length} legacy redirects; ${totalFiles} files in out/ (limit ${MAX_STATIC_FILES}).`,
);
