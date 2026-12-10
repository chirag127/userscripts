import type { Metadata } from 'next';
import Link from 'next/link';
import { DocPage } from '@/components/doc-page';
import { getSiteData } from '@/lib/site-data';

const data = getSiteData();

export const metadata: Metadata = {
  title: 'Compare projects',
  description: 'All projects side by side.',
  alternates: { canonical: '/compare/' },
};

function Cell({ href, label }: { readonly href?: string; readonly label: string }) {
  return href ? (
    <Link href={href} className="underline-offset-2 hover:underline">
      {label}
    </Link>
  ) : null;
}

export default function ComparePage() {
  return (
    <DocPage
      title="Compare projects"
      description="All projects side by side. An empty cell means the project has no data for it yet."
    >
      <div className="not-prose my-4 overflow-x-auto rounded-lg border">
        <table className="w-full text-sm">
          <thead className="bg-muted/50 text-left">
            <tr>
              {[
                'Project',
                'Type',
                'Latest version',
                'License',
                'Last change',
                'Install',
                'Privacy',
                'Changelog',
                'Pages',
              ].map((heading) => (
                <th key={heading} className="p-2 font-medium whitespace-nowrap">
                  {heading}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {data.projects.map((project) => (
              <tr key={project.slug} className="border-t">
                <td className="p-2 font-medium">
                  <Cell href={project.href} label={project.name} />
                </td>
                <td className="p-2 whitespace-nowrap">{project.typeLabel}</td>
                <td className="p-2 whitespace-nowrap">{project.version ?? ''}</td>
                <td className="p-2">{project.license ?? ''}</td>
                <td className="p-2 whitespace-nowrap">{project.updated ?? ''}</td>
                <td className="p-2">
                  <Cell href={project.installHref} label="Install" />
                </td>
                <td className="p-2">
                  <Cell href={project.privacyHref} label="Privacy" />
                </td>
                <td className="p-2">
                  <Cell href={project.changelogHref} label="Changes" />
                </td>
                <td className="p-2 tabular-nums">{project.pages.length}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </DocPage>
  );
}
