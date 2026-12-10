import type { Metadata } from 'next';
import Link from 'next/link';
import { DocPage } from '@/components/doc-page';
import { getSiteData } from '@/lib/site-data';

const data = getSiteData();

export const metadata: Metadata = {
  title: 'All projects',
  description: `Every project on ${data.site.title}.`,
  alternates: { canonical: '/projects/' },
};

export default function ProjectsPage() {
  return (
    <DocPage
      title="All projects"
      description={`Every project on this site, grouped by type. ${data.stats.totalProjects} projects in all. Use the search in the header to find a page.`}
      toc={data.stats.byType.map((group) => ({
        title: group.groupLabel,
        url: `#${group.type}`,
        depth: 2,
      }))}
    >
      {data.stats.byType.map((group) => (
        <section key={group.type}>
          <h2 id={group.type}>{group.groupLabel}</h2>
          <div className="not-prose my-4 overflow-x-auto rounded-lg border">
            <table className="w-full text-sm">
              <thead className="bg-muted/50 text-left">
                <tr>
                  <th className="p-2 font-medium">Project</th>
                  <th className="p-2 font-medium">What it does</th>
                  <th className="p-2 font-medium">Latest version</th>
                  <th className="p-2 font-medium">Last change</th>
                </tr>
              </thead>
              <tbody>
                {data.projects
                  .filter((project) => project.type === group.type)
                  .map((project) => (
                    <tr key={project.slug} className="border-t align-top">
                      <td className="p-2 font-medium">
                        <Link href={project.href} className="underline-offset-2 hover:underline">
                          {project.name}
                        </Link>
                      </td>
                      <td className="p-2 text-muted-foreground">{project.summary}</td>
                      <td className="p-2 whitespace-nowrap">{project.version ?? ''}</td>
                      <td className="p-2 whitespace-nowrap">{project.updated ?? ''}</td>
                    </tr>
                  ))}
              </tbody>
            </table>
          </div>
        </section>
      ))}
    </DocPage>
  );
}
