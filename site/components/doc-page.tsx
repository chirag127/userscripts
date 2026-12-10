import type { TOCItemType } from 'fumadocs-core/toc';
import Link from 'next/link';
import type { ReactNode } from 'react';

export interface PageNavLink {
  readonly title: string;
  readonly href: string;
}

interface DocPageProps {
  readonly title: string;
  readonly description?: string;
  readonly eyebrow?: PageNavLink;
  readonly toc?: TOCItemType[];
  readonly projectPages?: readonly (PageNavLink & { readonly active: boolean })[];
  readonly prev?: PageNavLink;
  readonly next?: PageNavLink;
  readonly editUrl?: string;
  readonly lastUpdated?: string;
  readonly children: ReactNode;
}

function tocLabel(item: TOCItemType): ReactNode {
  return item.title;
}

/** Article layout: title, body, prev/next, and a right column with the project pages and the on-page TOC. */
export function DocPage({
  title,
  description,
  eyebrow,
  toc = [],
  projectPages = [],
  prev,
  next,
  editUrl,
  lastUpdated,
  children,
}: DocPageProps) {
  const tocItems = toc.filter((item) => item.depth >= 2 && item.depth <= 3);
  const hasAside = projectPages.length > 0 || tocItems.length > 0;

  return (
    <div className="flex w-full gap-8">
      <article className="min-w-0 flex-1" data-pagefind-body>
        {eyebrow ? (
          <Link
            href={eyebrow.href}
            className="text-sm font-medium text-muted-foreground no-underline hover:text-foreground"
            data-pagefind-ignore
          >
            {eyebrow.title}
          </Link>
        ) : null}
        <h1 className="mt-1 text-3xl font-bold tracking-tight">{title}</h1>
        {description ? <p className="mt-2 text-base text-muted-foreground">{description}</p> : null}

        {projectPages.length > 0 ? (
          <details className="mt-4 rounded-lg border bg-card p-3 xl:hidden" data-pagefind-ignore>
            <summary className="cursor-pointer text-sm font-medium">Pages in this project</summary>
            <ul className="mt-2 grid gap-1 text-sm sm:grid-cols-2">
              {projectPages.map((page) => (
                <li key={page.href}>
                  <Link
                    href={page.href}
                    aria-current={page.active ? 'page' : undefined}
                    className={
                      page.active
                        ? 'font-semibold text-foreground'
                        : 'text-muted-foreground hover:text-foreground'
                    }
                  >
                    {page.title}
                  </Link>
                </li>
              ))}
            </ul>
          </details>
        ) : null}

        <div className="prose doc-prose mt-6 max-w-none dark:prose-invert">{children}</div>

        <footer className="mt-10 border-t pt-6" data-pagefind-ignore>
          <div className="flex flex-wrap items-center justify-between gap-2 text-sm text-muted-foreground">
            {lastUpdated ? <span>Last updated: {lastUpdated}</span> : <span />}
            {editUrl ? (
              <a href={editUrl} target="_blank" rel="noopener noreferrer" className="hover:text-foreground">
                Edit this page on GitHub
              </a>
            ) : null}
          </div>
          {prev || next ? (
            <nav aria-label="Previous and next pages" className="mt-6 grid gap-3 sm:grid-cols-2">
              {prev ? (
                <Link
                  href={prev.href}
                  className="rounded-lg border p-4 no-underline transition-colors hover:bg-accent/50"
                >
                  <span className="block text-xs text-muted-foreground">Previous</span>
                  <span className="block font-medium">{prev.title}</span>
                </Link>
              ) : (
                <span />
              )}
              {next ? (
                <Link
                  href={next.href}
                  className="rounded-lg border p-4 text-right no-underline transition-colors hover:bg-accent/50"
                >
                  <span className="block text-xs text-muted-foreground">Next</span>
                  <span className="block font-medium">{next.title}</span>
                </Link>
              ) : null}
            </nav>
          ) : null}
        </footer>
      </article>

      {hasAside ? (
        <aside className="hidden w-56 shrink-0 xl:block" data-pagefind-ignore>
          {projectPages.length > 0 ? (
            <nav aria-label="Pages in this project" className="mb-6">
              <p className="mb-2 text-xs font-semibold tracking-wide text-muted-foreground uppercase">
                This project
              </p>
              <ul className="space-y-1 text-sm">
                {projectPages.map((page) => (
                  <li key={page.href}>
                    <Link
                      href={page.href}
                      aria-current={page.active ? 'page' : undefined}
                      className={
                        page.active
                          ? 'block rounded px-2 py-1 font-medium text-foreground bg-accent'
                          : 'block rounded px-2 py-1 text-muted-foreground hover:bg-accent/60 hover:text-foreground'
                      }
                    >
                      {page.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ) : null}
          {tocItems.length > 0 ? (
            <nav aria-label="On this page">
              <p className="mb-2 text-xs font-semibold tracking-wide text-muted-foreground uppercase">
                On this page
              </p>
              <ul className="space-y-1 text-sm">
                {tocItems.map((item) => (
                  <li key={item.url} className={item.depth === 3 ? 'pl-3' : undefined}>
                    <a href={item.url} className="text-muted-foreground hover:text-foreground">
                      {tocLabel(item)}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          ) : null}
        </aside>
      ) : null}
    </div>
  );
}
