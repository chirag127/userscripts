import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import type { SiteData } from '../generator/build-content.ts';
import { renderPrivacy, renderTerms } from '../generator/legal/render.ts';
import { describeMatch, parseMetadata } from '../generator/templates/userscript/metadata.ts';

const root = process.cwd();
const dataFile = join(root, 'data', 'generated', 'site-data.json');

describe('userscript metadata parser', () => {
  it('reads version, matches and grants', () => {
    const meta = parseMetadata(
      [
        '// ==UserScript==',
        '// @name X',
        '// @version 1.2.3',
        '// @match *://*/*',
        '// @grant GM_getValue',
        '// ==/UserScript==',
      ].join('\n'),
    );
    expect(meta?.version).toBe('1.2.3');
    expect(meta?.matches).toEqual(['*://*/*']);
    expect(meta?.grants).toEqual(['GM_getValue']);
  });

  it('returns undefined without a closed block', () => {
    expect(parseMetadata('// ==UserScript==\n// @name X')).toBeUndefined();
  });

  it('describes match patterns in plain words', () => {
    expect(describeMatch('*://*/*')).toBe('All pages on every site.');
  });
});

describe('legal renderer', () => {
  const project = {
    slug: 'demo',
    name: 'Demo',
    type: 'userscript' as const,
    repoUrl: 'https://github.com/example/demo',
    summary: 'Demo script.',
  };
  const legal = {
    lastUpdated: '2026-12-09',
    dataCollected: [],
    dataStored: [],
    dataSent: [],
    retention: 'No data is kept.',
    permissions: [],
  };

  it('prints lastUpdated exactly as given', () => {
    expect(renderPrivacy(project, legal)).toContain('Last updated: 2026-12-09');
  });

  it('links terms to the privacy page', () => {
    expect(renderTerms(project, legal)).toContain('(/demo/privacy/)');
  });
});

describe.skipIf(!existsSync(dataFile))('generated site data', () => {
  const data = JSON.parse(readFileSync(dataFile, 'utf8')) as SiteData;

  it('has one entry per config project', () => {
    const config = JSON.parse(readFileSync(join(root, 'site.config.json'), 'utf8')) as {
      projects: unknown[];
    };
    expect(data.projects).toHaveLength(config.projects.length);
  });

  it('keeps the legacy URL shape for every project', () => {
    for (const project of data.projects) {
      expect(project.href).toBe(`/${project.slug}/`);
      const slugs = project.pages.map((page) => page.slug);
      expect(slugs[0]).toBe('');
      expect(slugs).toContain('privacy');
      expect(slugs).toContain('changelog');
      for (const page of project.pages) {
        expect(page.href).toMatch(new RegExp(`^/${project.slug}/([a-z0-9-]+/)*$`));
      }
    }
  });

  it('every userscript has install and terms pages', () => {
    for (const project of data.projects.filter((p) => p.type === 'userscript')) {
      expect(project.installHref, project.slug).toBe(`/${project.slug}/install/`);
      expect(project.termsHref, project.slug).toBe(`/${project.slug}/terms/`);
    }
  });
});
