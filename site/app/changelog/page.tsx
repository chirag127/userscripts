import type { Metadata } from 'next';
import Link from 'next/link';
import { DocPage } from '@/components/doc-page';
import { getSiteData } from '@/lib/site-data';

const data = getSiteData();

export const metadata: Metadata = {
  title: 'Changelog',
  description: 'Releases across every project, newest first.',
  alternates: { canonical: '/changelog/' },
};

export default function ChangelogPage() {
  const total = data.stats.totalReleases;
  const shown = data.changelog.length;
  return (
    <DocPage
      title="Changelog"
      description={`Releases and changelog entries from every project, newest first.${total > shown ? ` The newest ${shown} of ${total} are shown.` : ''}`}
    >
      {shown === 0 ? (
        <p>No project has published a release, tag or changelog entry yet.</p>
      ) : (
        <div className="not-prose my-4 overflow-x-auto rounded-lg border">
          <table className="w-full text-sm">
            <thead className="bg-muted/50 text-left">
              <tr>
                <th className="p-2 font-medium">Date</th>
                <th className="p-2 font-medium">Project</th>
                <th className="p-2 font-medium">Version</th>
              </tr>
            </thead>
            <tbody>
              {data.changelog.map((entry) => (
                <tr key={`${entry.projectSlug}-${entry.version}-${entry.date}`} className="border-t">
                  <td className="p-2 whitespace-nowrap tabular-nums">{entry.date}</td>
                  <td className="p-2">
                    <Link href={entry.projectHref} className="underline-offset-2 hover:underline">
                      {entry.projectName}
                    </Link>
                  </td>
                  <td className="p-2">
                    <a href={entry.url} className="underline-offset-2 hover:underline">
                      {entry.version}
                    </a>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      {data.news.length > 0 ? (
        <p>
          Posts about the projects are in <Link href="/news/">the news</Link>.
        </p>
      ) : null}
    </DocPage>
  );
}
