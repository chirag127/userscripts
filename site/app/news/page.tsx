import type { Metadata } from 'next';
import Link from 'next/link';
import { DocPage } from '@/components/doc-page';
import { getSiteData } from '@/lib/site-data';

const data = getSiteData();

export const metadata: Metadata = {
  title: 'News',
  description: 'Posts about the projects on this site.',
  alternates: { canonical: '/news/' },
};

export default function NewsPage() {
  return (
    <DocPage title="News" description="Posts about the projects on this site.">
      <p>
        Subscribe with the <a href="/news/rss.xml">RSS feed</a>.
      </p>
      {data.news.length === 0 ? (
        <p>No posts yet.</p>
      ) : (
        <ul className="not-prose my-4 flex flex-col gap-3">
          {data.news.map((post) => (
            <li key={post.slug}>
              <Link
                href={post.href}
                className="group block rounded-lg border bg-card p-4 transition-colors hover:bg-accent/40"
              >
                <span className="block text-xs text-muted-foreground tabular-nums">{post.date}</span>
                <span className="mt-1 block font-semibold group-hover:underline">{post.title}</span>
                <span className="mt-1 block text-sm text-muted-foreground">{post.excerpt}</span>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </DocPage>
  );
}
