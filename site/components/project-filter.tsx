'use client';

import Link from 'next/link';
import { useMemo, useState } from 'react';

export interface ProjectCardData {
  readonly slug: string;
  readonly name: string;
  readonly summary: string;
  readonly href: string;
  readonly typeLabel: string;
  readonly version?: string;
}

/** Project grid with a plain text filter. All cards are in the static HTML; the filter only hides them. */
export function ProjectFilter({ projects }: { readonly projects: readonly ProjectCardData[] }) {
  const [query, setQuery] = useState('');
  const needle = query.trim().toLowerCase();
  const visible = useMemo(
    () =>
      needle === ''
        ? projects
        : projects.filter((p) => `${p.name} ${p.summary} ${p.slug}`.toLowerCase().includes(needle)),
    [projects, needle],
  );

  return (
    <div className="mt-4 flex flex-col gap-4">
      <label className="flex flex-col gap-1.5 text-sm font-medium">
        Filter projects
        <input
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Name, site or what it does"
          className="h-10 w-full max-w-md rounded-md border bg-background px-3 text-sm font-normal outline-none focus-visible:ring-2 focus-visible:ring-ring"
        />
      </label>
      <p className="text-sm text-muted-foreground" aria-live="polite">
        {visible.length} of {projects.length} projects
      </p>
      <ul className="grid gap-3 sm:grid-cols-2">
        {visible.map((project) => (
          <li key={project.slug}>
            <Link
              href={project.href}
              className="group flex h-full flex-col gap-1.5 rounded-lg border bg-card p-4 transition-colors hover:border-foreground/30 hover:bg-accent/40"
            >
              <span className="flex items-baseline justify-between gap-2">
                <span className="font-semibold group-hover:underline">{project.name}</span>
                {project.version ? (
                  <span className="shrink-0 rounded border px-1.5 text-xs text-muted-foreground">
                    {project.version}
                  </span>
                ) : null}
              </span>
              <span className="line-clamp-3 text-sm text-muted-foreground">{project.summary}</span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
