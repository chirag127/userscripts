import siteDataJson from '@/data/generated/site-data.json';
import type {
  GlobalChangelogEntry,
  PreparedNewsPost,
  PreparedPageSummary,
  PreparedProject,
  SiteData,
} from '@/generator/build-content';

const DATA = siteDataJson as SiteData;

export function getSiteData(): SiteData {
  return DATA;
}

export function getProject(slug: string): PreparedProject | undefined {
  return DATA.projects.find((project) => project.slug === slug);
}

export function getPageSummary(projectSlug: string, pageSlug: string): PreparedPageSummary | undefined {
  const project = getProject(projectSlug);
  return project?.pages.find((page) => page.slug === pageSlug);
}

export function getNewsPost(slug: string): PreparedNewsPost | undefined {
  return DATA.news.find((post) => post.slug === slug);
}

export function getAdjacentPages(
  project: PreparedProject,
  pageSlug: string,
): { prev?: PreparedPageSummary; next?: PreparedPageSummary } {
  const idx = project.pages.findIndex((page) => page.slug === pageSlug);
  if (idx === -1) return {};
  return {
    prev: idx > 0 ? project.pages[idx - 1] : undefined,
    next: idx + 1 < project.pages.length ? project.pages[idx + 1] : undefined,
  };
}

export type { GlobalChangelogEntry, PreparedNewsPost, PreparedPageSummary, PreparedProject, SiteData };
