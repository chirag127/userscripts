/**
 * Generates Fumadocs Markdown/MDX content, site metadata JSON, sitemaps,
 * llms.txt, robots.txt and news RSS feed from site/site.config.json and
 * the checked-out script submodules.
 *
 * Run from site/: node generator/build-content.ts
 */
import {
  cpSync,
  existsSync,
  mkdirSync,
  readdirSync,
  readFileSync,
  rmSync,
  statSync,
  writeFileSync,
} from 'node:fs';
import { dirname, extname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { parse } from 'yaml';
import { normalizeBase, withBase } from './build/base.ts';
import { addExtraPages, editUrlFor, type HistoryEntry } from './build/extra-pages.ts';
import { isRepoRoot, lastCommitDate, samePath } from './build/git.ts';
import { githubClient } from './build/github.ts';
import { frontmatter, splitFrontmatter, takeH1 } from './build/markdown.ts';
import { loadSiteConfig } from './config/load.ts';
import {
  PROJECT_TYPES,
  type ProjectType,
  type SiteConfig,
  TYPE_GROUP_LABELS,
  TYPE_LABELS,
} from './config/types.ts';
import { fieldsNeedingReview } from './legal/render.ts';
import { pages as libraryPages } from './templates/library/index.ts';
import { resolveInRepo } from './templates/shared.ts';
import type { PageSpec, TemplateContext, TemplateFn } from './templates/types.ts';
import { pages as userscriptPages } from './templates/userscript/index.ts';

const SITE_DIR = resolve(fileURLToPath(new URL('../', import.meta.url)));
const REPO_ROOT = resolve(SITE_DIR, '..');
const CONFIG_FILE = join(SITE_DIR, 'site.config.json');
const CONTENT_DIR = join(SITE_DIR, 'content', 'generated');
const DATA_DIR = join(SITE_DIR, 'data', 'generated');
const PUBLIC_DIR = join(SITE_DIR, 'public');

const PAGE_SLUG = /^([a-z0-9]+(-[a-z0-9]+)*)(\/[a-z0-9]+(-[a-z0-9]+)*)*$/;
const NEWS_PREFIX = 'news';
const CHANGELOG_LIMIT = 300;
const INSTALL_SLUGS = ['install', 'download', 'launch', 'subscribe'] as const;

const TEMPLATES: Partial<Record<ProjectType, TemplateFn>> = {
  userscript: userscriptPages,
  library: libraryPages,
};

export interface PreparedPageSummary {
  slug: string;
  title: string;
  label: string;
  href: string;
  description?: string;
  editUrl?: string;
  lastUpdated?: string;
}

export interface PreparedProject {
  slug: string;
  name: string;
  type: ProjectType;
  typeLabel: string;
  summary: string;
  repoUrl: string;
  homepage?: string;
  license?: string;
  installHref?: string;
  privacyHref?: string;
  termsHref?: string;
  changelogHref?: string;
  href: string;
  version?: string;
  updated?: string;
  pages: PreparedPageSummary[];
  history: HistoryEntry[];
  needsReview: string[];
}

export interface PreparedNewsPost {
  slug: string;
  title: string;
  date: string;
  excerpt: string;
  href: string;
}

export interface GlobalChangelogEntry {
  date: string;
  projectSlug: string;
  projectName: string;
  projectHref: string;
  version: string;
  url: string;
}

export interface SiteData {
  site: {
    title: string;
    description: string;
    url: string;
    repoUrl?: string;
    base: string;
  };
  generatedAt: string;
  stats: {
    totalProjects: number;
    totalPages: number;
    totalReleases: number;
    byType: { type: ProjectType; label: string; groupLabel: string; count: number }[];
  };
  projects: PreparedProject[];
  news: PreparedNewsPost[];
  changelog: GlobalChangelogEntry[];
}

function pagePath(projectSlug: string, pageSlug: string): string {
  return pageSlug === '' ? `/${projectSlug}/` : `/${projectSlug}/${pageSlug}/`;
}

function checkPages(projectSlug: string, pages: PageSpec[]): void {
  if (pages.length === 0 || pages[0]?.slug !== '') {
    throw new Error(`${projectSlug}: the first page must be the project home page (slug "")`);
  }
  const seen = new Set<string>();
  for (const page of pages) {
    if (page.slug !== '' && !PAGE_SLUG.test(page.slug)) {
      throw new Error(`${projectSlug}: invalid page slug "${page.slug}"`);
    }
    if (seen.has(page.slug)) {
      throw new Error(`${projectSlug}: page slug "${page.slug}" is used twice`);
    }
    seen.add(page.slug);
    if (page.title.trim() === '') {
      throw new Error(`${projectSlug}: page "${page.slug}" has no title`);
    }
    for (const asset of page.assets ?? []) {
      if (!asset.to.startsWith(`${projectSlug}/`) || asset.to.split('/').includes('..')) {
        throw new Error(`${projectSlug}: asset target must start with "${projectSlug}/": ${asset.to}`);
      }
      if (!existsSync(asset.from)) {
        throw new Error(`${projectSlug}: asset not found: ${asset.from}`);
      }
    }
  }
}

function sortPages(pages: PageSpec[]): PageSpec[] {
  const [home, ...rest] = pages;
  const sorted = rest
    .map((page, index) => ({ page, index }))
    .sort((a, b) => (a.page.order ?? 50) - (b.page.order ?? 50) || a.index - b.index)
    .map((entry) => entry.page);
  return home ? [home, ...sorted] : sorted;
}

function extractSidebarLabel(page: PageSpec): string {
  if (page.label) return page.label;
  const sb = page.frontmatter?.sidebar;
  if (typeof sb === 'object' && sb !== null && 'label' in sb && typeof sb.label === 'string') {
    return sb.label;
  }
  return page.title;
}

function writeDoc(file: string, data: Record<string, unknown>, body: string): void {
  mkdirSync(dirname(file), { recursive: true });
  const cleanData: Record<string, unknown> = {};
  for (const [key, value] of Object.entries(data)) {
    if (value !== undefined) cleanData[key] = value;
  }
  writeFileSync(file, `${frontmatter(cleanData)}${body.trimStart()}`);
}

function escapeXml(value: string): string {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&apos;');
}

function extractExcerpt(markdown: string): string {
  const paragraphs = markdown
    .split(/\r?\n\r?\n/)
    .map((p) => p.trim())
    .filter((p) => p !== '' && !p.startsWith('#') && !p.startsWith(':::'));
  const first = paragraphs[0] ?? '';
  return first.replace(/\[([^\]]+)\]\([^)]+\)/g, '$1').replace(/[*_`]/g, '');
}

function writeNews(config: SiteConfig, base: string): PreparedNewsPost[] {
  if (!config.site.newsDir) return [];
  const source = resolveInRepo(REPO_ROOT, config.site.newsDir);
  if (!existsSync(source) || !statSync(source).isDirectory()) {
    throw new Error(`site.newsDir not found: ${config.site.newsDir}`);
  }
  const posts: PreparedNewsPost[] = [];
  for (const entry of readdirSync(source).sort()) {
    const ext = extname(entry).toLowerCase();
    if (!['.md', '.mdx'].includes(ext) || entry.toLowerCase().startsWith('index.')) continue;
    const slug = entry.slice(0, -ext.length);
    const full = join(source, entry);
    const { data, body } = splitFrontmatter(readFileSync(full, 'utf8'));
    const parsed = (data ? parse(data) : {}) as Record<string, unknown> | null;
    const h1 = takeH1(body);
    const title =
      typeof parsed?.title === 'string'
        ? parsed.title
        : (h1.title ?? slug.replace(/^\d{4}-\d{2}-\d{2}-/, '').replaceAll('-', ' '));
    const pageBody = typeof parsed?.title === 'string' ? body : h1.body;
    const rawDate = parsed?.date;
    const date =
      rawDate instanceof Date
        ? rawDate.toISOString().slice(0, 10)
        : typeof rawDate === 'string'
          ? rawDate.slice(0, 10)
          : (/^(\d{4}-\d{2}-\d{2})/.exec(slug)?.[1] ?? '');
    const description =
      typeof parsed?.description === 'string' ? parsed.description : extractExcerpt(pageBody);
    const href = withBase(base, `/${NEWS_PREFIX}/${slug}/`);

    writeDoc(
      join(CONTENT_DIR, NEWS_PREFIX, `${slug}${ext}`),
      {
        title,
        description,
        date: date || undefined,
        section: 'news',
      },
      `${pageBody.trimEnd()}\n`,
    );

    posts.push({ slug, title, date, excerpt: description, href });
  }
  posts.sort((a, b) => b.date.localeCompare(a.date) || a.slug.localeCompare(b.slug));
  return posts;
}

function writeRss(site: SiteData['site'], posts: PreparedNewsPost[]): void {
  if (posts.length === 0) return;
  const origin = site.url.replace(/\/+$/, '');
  const items = posts
    .map((post) => {
      const link = `${origin}${post.href}`;
      const pubDate = post.date ? new Date(`${post.date}T00:00:00Z`).toUTCString() : undefined;
      return [
        '    <item>',
        `      <title>${escapeXml(post.title)}</title>`,
        `      <link>${escapeXml(link)}</link>`,
        `      <guid>${escapeXml(link)}</guid>`,
        ...(pubDate ? [`      <pubDate>${escapeXml(pubDate)}</pubDate>`] : []),
        `      <description>${escapeXml(post.excerpt)}</description>`,
        '    </item>',
      ].join('\n');
    })
    .join('\n');

  const rss = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<rss version="2.0">',
    '  <channel>',
    `    <title>${escapeXml(`${site.title} — News`)}</title>`,
    `    <link>${escapeXml(`${origin}${site.base}/news/`)}</link>`,
    `    <description>${escapeXml(site.description)}</description>`,
    items,
    '  </channel>',
    '</rss>',
    '',
  ].join('\n');

  const newsPublicDir = join(PUBLIC_DIR, NEWS_PREFIX);
  mkdirSync(newsPublicDir, { recursive: true });
  writeFileSync(join(newsPublicDir, 'rss.xml'), rss);
}

function writeSeoAndLlms(
  site: SiteData['site'],
  projects: PreparedProject[],
  news: PreparedNewsPost[],
  allPageDocs: { url: string; title: string; description?: string; body: string }[],
): void {
  const origin = site.url.replace(/\/+$/, '');
  const base = site.base;

  const urls = new Set<string>([
    `${origin}${base}/`,
    `${origin}${base}/projects/`,
    `${origin}${base}/compare/`,
    `${origin}${base}/changelog/`,
  ]);
  if (news.length > 0) {
    urls.add(`${origin}${base}/news/`);
    for (const post of news) urls.add(`${origin}${post.href}`);
  }
  for (const project of projects) {
    for (const page of project.pages) {
      urls.add(`${origin}${page.href}`);
    }
  }

  const sortedUrls = [...urls].sort();
  const sitemap0 = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...sortedUrls.map((loc) => `<url><loc>${escapeXml(loc)}</loc></url>`),
    '</urlset>',
    '',
  ].join('\n');

  const sitemapIndex = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    `<sitemap><loc>${escapeXml(`${origin}${base}/sitemap-0.xml`)}</loc></sitemap>`,
    '</sitemapindex>',
    '',
  ].join('\n');

  const robots = ['User-agent: *', 'Allow: /', '', `Sitemap: ${origin}${base}/sitemap-index.xml`, ''].join(
    '\n',
  );

  const llmsLines: string[] = [
    `# ${site.title}`,
    '',
    `> ${site.description}`,
    '',
    '## Site pages',
    '',
    `- [Home](${origin}${base}/)`,
    `- [All projects](${origin}${base}/projects/)`,
    `- [Compare projects](${origin}${base}/compare/)`,
    `- [Changelog](${origin}${base}/changelog/)`,
  ];
  if (news.length > 0) llmsLines.push(`- [News](${origin}${base}/news/)`);
  llmsLines.push('', '## Projects', '');
  for (const project of projects) {
    llmsLines.push(`- [${project.name}](${origin}${project.href}): ${project.summary}`);
  }
  llmsLines.push('');

  const llmsFullParts: string[] = [
    `# ${site.title}`,
    '',
    `> ${site.description}`,
    '',
    ...allPageDocs.map((doc) => {
      const heading = `## ${doc.title} (${origin}${doc.url})`;
      const desc = doc.description ? `\n\n${doc.description}` : '';
      return `${heading}${desc}\n\n${doc.body.trim()}\n`;
    }),
  ];

  mkdirSync(PUBLIC_DIR, { recursive: true });
  writeFileSync(join(PUBLIC_DIR, 'sitemap-0.xml'), sitemap0);
  writeFileSync(join(PUBLIC_DIR, 'sitemap.xml'), sitemap0);
  writeFileSync(join(PUBLIC_DIR, 'sitemap-index.xml'), sitemapIndex);
  writeFileSync(join(PUBLIC_DIR, 'robots.txt'), robots);
  writeFileSync(join(PUBLIC_DIR, 'llms.txt'), llmsLines.join('\n'));
  writeFileSync(join(PUBLIC_DIR, 'llms-full.txt'), llmsFullParts.join('\n'));
}

export async function generateContent(): Promise<SiteData> {
  const config = loadSiteConfig(CONFIG_FILE);
  const base = normalizeBase(config.site.base);
  const siteUrl = (config.site.url ?? 'https://userscripts.oriz.in').replace(/\/+$/, '');

  rmSync(CONTENT_DIR, { recursive: true, force: true });
  mkdirSync(CONTENT_DIR, { recursive: true });
  mkdirSync(DATA_DIR, { recursive: true });
  mkdirSync(PUBLIC_DIR, { recursive: true });

  const token = process.env.GITHUB_TOKEN?.trim();
  const github = token ? githubClient(token, (msg) => console.warn(`warning: ${msg}`)) : undefined;

  const roots = config.projects.map((project) =>
    project.path ? resolveInRepo(REPO_ROOT, project.path) : REPO_ROOT,
  );

  const dates = new Map<string, string | undefined>();
  const dateOf = (file: string | undefined): string | undefined => {
    if (!file) return undefined;
    if (!dates.has(file)) dates.set(file, lastCommitDate(file));
    return dates.get(file);
  };

  const prepared: PreparedProject[] = [];
  const allPageDocs: { url: string; title: string; description?: string; body: string }[] = [];

  for (const [index, project] of config.projects.entries()) {
    const projectRoot = roots[index] ?? REPO_ROOT;
    const ctx: TemplateContext = { site: config.site, project, repoRoot: REPO_ROOT, projectRoot };
    const template = TEMPLATES[project.type];
    if (!template) {
      throw new Error(`${project.slug}: unsupported project type "${project.type}"`);
    }
    const shared = roots.filter((root) => samePath(root, projectRoot)).length > 1;
    const templatePages = await template(ctx);
    const extra = await addExtraPages({
      ctx,
      pages: templatePages,
      shared,
      github,
      changelogUrl: withBase(base, pagePath(project.slug, 'changelog')),
    });
    const pages = sortPages(extra.pages);
    checkPages(project.slug, pages);

    const ownFolder = !shared && (!samePath(projectRoot, REPO_ROOT) || isRepoRoot(projectRoot));
    const pageSummaries: PreparedPageSummary[] = [];

    for (const page of pages) {
      const ext = page.format ?? 'md';
      const file =
        page.slug === ''
          ? join(CONTENT_DIR, project.slug, `index.${ext}`)
          : join(CONTENT_DIR, project.slug, `${page.slug}.${ext}`);
      const source = page.sourceFile ?? CONFIG_FILE;
      const editUrl = editUrlFor(ctx, resolve(source));
      const lastUpdated = dateOf(source);
      const label = extractSidebarLabel(page);
      const href = withBase(base, pagePath(project.slug, page.slug));

      writeDoc(
        file,
        {
          title: page.title,
          description: page.description,
          projectSlug: project.slug,
          pageLabel: label,
          editUrl,
          lastUpdated,
        },
        page.body,
      );

      for (const asset of page.assets ?? []) {
        const target = join(PUBLIC_DIR, asset.to);
        mkdirSync(dirname(target), { recursive: true });
        cpSync(asset.from, target);
      }

      pageSummaries.push({
        slug: page.slug,
        title: page.title,
        label,
        href,
        description: page.description,
        editUrl,
        lastUpdated,
      });

      allPageDocs.push({
        url: href,
        title: page.slug === '' ? project.name : `${project.name} — ${page.title}`,
        description: page.description,
        body: page.body,
      });
    }

    const slugs = new Set(pages.map((p) => p.slug));
    const installSlug = INSTALL_SLUGS.find((s) => slugs.has(s));

    prepared.push({
      slug: project.slug,
      name: project.name,
      type: project.type,
      typeLabel: TYPE_LABELS[project.type],
      summary: project.summary,
      repoUrl: project.repoUrl,
      homepage: project.homepage,
      license: project.license,
      installHref: installSlug ? withBase(base, pagePath(project.slug, installSlug)) : undefined,
      privacyHref: slugs.has('privacy') ? withBase(base, pagePath(project.slug, 'privacy')) : undefined,
      termsHref: slugs.has('terms') ? withBase(base, pagePath(project.slug, 'terms')) : undefined,
      changelogHref: slugs.has('changelog') ? withBase(base, pagePath(project.slug, 'changelog')) : undefined,
      href: withBase(base, pagePath(project.slug, '')),
      version: extra.history[0]?.name,
      updated: (ownFolder ? dateOf(projectRoot) : undefined) ?? extra.history[0]?.date,
      pages: pageSummaries,
      history: extra.history,
      needsReview: project.legal ? fieldsNeedingReview(project.legal) : [],
    });
  }

  const news = writeNews(config, base);

  const changelog: GlobalChangelogEntry[] = prepared
    .flatMap((project) =>
      project.history.map((entry) => ({
        date: entry.date ?? '',
        projectSlug: project.slug,
        projectName: project.name,
        projectHref: project.href,
        version: entry.name,
        url: entry.url,
      })),
    )
    .sort((a, b) => b.date.localeCompare(a.date) || a.projectName.localeCompare(b.projectName))
    .slice(0, CHANGELOG_LIMIT);

  const byType = PROJECT_TYPES.filter((type) => prepared.some((p) => p.type === type)).map((type) => ({
    type,
    label: TYPE_LABELS[type],
    groupLabel: TYPE_GROUP_LABELS[type],
    count: prepared.filter((p) => p.type === type).length,
  }));

  const totalPages = prepared.reduce((sum, p) => sum + p.pages.length, 0);
  const totalReleases = prepared.reduce((sum, p) => sum + p.history.length, 0);

  const siteMeta: SiteData['site'] = {
    title: config.site.title,
    description: config.site.description,
    url: siteUrl,
    repoUrl: config.site.repoUrl,
    base,
  };

  const siteData: SiteData = {
    site: siteMeta,
    generatedAt: dateOf(CONFIG_FILE) ?? '2026-12-11',
    stats: {
      totalProjects: prepared.length,
      totalPages,
      totalReleases,
      byType,
    },
    projects: prepared,
    news,
    changelog,
  };

  writeFileSync(join(DATA_DIR, 'site-data.json'), `${JSON.stringify(siteData, null, 2)}\n`);
  writeRss(siteMeta, news);
  writeSeoAndLlms(siteMeta, prepared, news, allPageDocs);

  for (const project of prepared) {
    if (project.needsReview.length > 0) {
      console.warn(`warning: ${project.slug}: legal fields need review: ${project.needsReview.join(', ')}`);
    }
  }
  console.log(
    `Generated ${prepared.length} projects, ${totalPages} project pages, ${news.length} news posts.`,
  );
  return siteData;
}

const isMain = process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url);
if (isMain) {
  await generateContent();
}
