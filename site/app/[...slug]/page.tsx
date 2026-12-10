import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { DocPage } from '@/components/doc-page';
import { getMDXComponents } from '@/components/mdx';
import { getAdjacentPages, getNewsPost, getProject } from '@/lib/site-data';
import { source } from '@/lib/source';

interface PageProps {
  readonly params: Promise<{ slug: string[] }>;
}

export const dynamicParams = false;

export function generateStaticParams() {
  return source.generateParams().filter((params) => params.slug.length > 0);
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const page = source.getPage(slug);
  if (!page) notFound();
  const [first] = slug;
  const project = first ? getProject(first) : undefined;
  const isHome = slug.length === 1;
  const title = project && !isHome ? `${page.data.title} - ${project.name}` : (page.data.title ?? '');
  return {
    title,
    description: page.data.description,
    alternates: { canonical: page.url },
    openGraph: { title, description: page.data.description, url: page.url },
  };
}

export default async function Page({ params }: PageProps) {
  const { slug } = await params;
  const page = source.getPage(slug);
  if (!page) notFound();
  const { body: Body, toc } = await page.data.load();
  const components = getMDXComponents();

  const [first, ...rest] = slug;
  if (first === 'news') {
    const post = getNewsPost(rest.join('/'));
    return (
      <DocPage
        title={page.data.title ?? ''}
        description={post?.date ? `Posted ${post.date}` : undefined}
        eyebrow={{ title: 'News', href: '/news/' }}
        toc={toc}
      >
        <Body components={components} />
      </DocPage>
    );
  }

  const project = first ? getProject(first) : undefined;
  if (!project) notFound();
  const pageSlug = rest.join('/');
  const summary = project.pages.find((item) => item.slug === pageSlug);
  const { prev, next } = getAdjacentPages(project, pageSlug);

  return (
    <DocPage
      title={page.data.title ?? project.name}
      description={pageSlug === '' ? undefined : page.data.description}
      eyebrow={
        pageSlug === ''
          ? { title: project.typeLabel, href: '/projects/' }
          : { title: project.name, href: project.href }
      }
      toc={toc}
      projectPages={project.pages.map((item) => ({
        title: item.label,
        href: item.href,
        active: item.slug === pageSlug,
      }))}
      prev={prev ? { title: prev.label, href: prev.href } : undefined}
      next={next ? { title: next.label, href: next.href } : undefined}
      editUrl={summary?.editUrl}
      lastUpdated={summary?.lastUpdated}
    >
      <Body components={components} />
    </DocPage>
  );
}
