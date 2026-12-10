import type { NavGroup, SiteNav } from '@chirag127/layout';
import type { ReactNode } from 'react';
import { getSiteData } from '@/lib/site-data';
import { DocsShell } from './DocsShell';

const BRAND_ICON = (
  <span
    className="grid size-7 place-items-center rounded-md bg-primary text-xs font-bold text-primary-foreground"
    aria-hidden="true"
  >
    US
  </span>
);

function buildSiteNav(): SiteNav {
  const data = getSiteData();
  const items = [
    { title: 'Home', href: '/' },
    {
      title: 'All projects',
      href: '/projects/',
      badge: (
        <span className="rounded bg-muted px-1.5 py-0.5 text-[11px] font-medium text-muted-foreground tabular-nums">
          {data.stats.totalProjects}
        </span>
      ),
    },
    { title: 'Compare projects', href: '/compare/' },
    { title: 'Changelog', href: '/changelog/' },
  ];
  if (data.news.length > 0) {
    items.push({ title: 'News', href: '/news/' });
  }

  const groups: NavGroup[] = data.stats.byType.map((group) => ({
    title: `${group.groupLabel} (${group.count})`,
    defaultOpen: group.count <= 5,
    items: data.projects
      .filter((project) => project.type === group.type)
      .map((project) => ({
        title: project.name,
        href: project.href,
      })),
  }));

  return {
    label: 'Userscripts',
    items,
    groups,
    bottomItems: [
      { title: 'llms.txt', href: '/llms.txt' },
      { title: 'News RSS', href: '/news/rss.xml' },
    ],
  };
}

interface SiteShellProps {
  readonly children: ReactNode;
}

export function SiteShell({ children }: SiteShellProps) {
  const data = getSiteData();
  const nav = buildSiteNav();
  const year = new Date().getFullYear();

  return (
    <DocsShell
      brandName={data.site.title}
      nav={nav}
      brandIcon={BRAND_ICON}
      footer={{
        brandName: data.site.title,
        tagline: data.site.description,
        columns: [
          {
            title: 'Browse',
            items: [
              { title: 'All projects', href: '/projects/' },
              { title: 'Compare projects', href: '/compare/' },
              { title: 'Changelog', href: '/changelog/' },
              { title: 'News', href: '/news/' },
            ],
          },
          {
            title: 'More',
            items: [
              { title: 'Oriz home', href: 'https://oriz.in/' },
              {
                title: 'Source code (MIT)',
                href: data.site.repoUrl ?? 'https://github.com/chirag127/userscripts',
              },
              { title: 'llms.txt', href: '/llms.txt' },
              { title: 'Sitemap', href: '/sitemap-index.xml' },
            ],
          },
        ],
        bottom: `© ${year} Oriz by Chirag Singhal. Open-source userscripts under the MIT license.`,
      }}
    >
      {children}
    </DocsShell>
  );
}
