import { ArrowRight } from 'lucide-react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { ProjectFilter } from '@/components/project-filter';
import { getSiteData } from '@/lib/site-data';

const data = getSiteData();

export const metadata: Metadata = {
  title: { absolute: data.site.title },
  description: data.site.description,
  alternates: { canonical: '/' },
};

const LINKS = [
  {
    title: 'All projects',
    href: '/projects/',
    description: `A table of all ${data.stats.totalProjects} projects, grouped by type.`,
  },
  {
    title: 'Compare projects',
    href: '/compare/',
    description: 'Version, license, install link and policies side by side.',
  },
  {
    title: 'Changelog',
    href: '/changelog/',
    description: `${data.stats.totalReleases} releases across every project, newest first.`,
  },
  { title: 'News', href: '/news/', description: 'Posts about the projects on this site.' },
];

export default function HomePage() {
  return (
    <div className="flex flex-col gap-10" data-pagefind-body>
      <section className="flex flex-col gap-4 pt-4">
        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">{data.site.title}</h1>
        <p className="max-w-3xl text-lg text-muted-foreground">{data.site.description}</p>
        <div className="flex flex-wrap gap-2" data-pagefind-ignore>
          <Link
            href="/projects/"
            className="inline-flex items-center gap-2 rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Browse all projects <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
          <Link
            href="/changelog/"
            className="inline-flex items-center gap-2 rounded-md border bg-secondary px-4 py-2 text-sm font-medium transition-colors hover:bg-accent"
          >
            What changed
          </Link>
          {data.site.repoUrl ? (
            <a
              href={data.site.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-md px-4 py-2 text-sm font-medium transition-colors hover:bg-accent"
            >
              Source code
            </a>
          ) : null}
        </div>
      </section>

      <section aria-labelledby="glance">
        <h2 id="glance" className="text-xl font-semibold">
          At a glance
        </h2>
        <p className="mt-1 text-muted-foreground">
          {data.stats.totalProjects} projects with {data.stats.totalPages} pages of guides, install steps and
          policies.
        </p>
        <div className="mt-4 grid gap-3 sm:grid-cols-3">
          {data.stats.byType.map((group) => (
            <div key={group.type} className="rounded-lg border bg-card p-4">
              <p className="text-sm text-muted-foreground">{group.groupLabel}</p>
              <p className="mt-1 text-2xl font-semibold tabular-nums">{group.count}</p>
            </div>
          ))}
          <div className="rounded-lg border bg-card p-4">
            <p className="text-sm text-muted-foreground">Releases tracked</p>
            <p className="mt-1 text-2xl font-semibold tabular-nums">{data.stats.totalReleases}</p>
          </div>
        </div>
      </section>

      <section aria-labelledby="browse">
        <h2 id="browse" className="text-xl font-semibold">
          Browse
        </h2>
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          {LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="group flex items-center justify-between gap-4 rounded-lg border bg-card p-4 transition-colors hover:bg-accent/40"
            >
              <span>
                <span className="block font-semibold group-hover:underline">{link.title}</span>
                <span className="mt-1 block text-sm text-muted-foreground">{link.description}</span>
              </span>
              <ArrowRight className="size-4 shrink-0 text-muted-foreground" aria-hidden="true" />
            </Link>
          ))}
        </div>
      </section>

      <section aria-labelledby="projects" data-pagefind-ignore>
        <h2 id="projects" className="text-xl font-semibold">
          Projects
        </h2>
        <ProjectFilter
          projects={data.projects.map((project) => ({
            slug: project.slug,
            name: project.name,
            summary: project.summary,
            href: project.href,
            typeLabel: project.typeLabel,
            version: project.version,
          }))}
        />
      </section>
    </div>
  );
}
