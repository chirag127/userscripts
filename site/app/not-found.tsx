import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="flex flex-col gap-4 py-10" data-pagefind-ignore="all">
      <h1 className="text-3xl font-bold tracking-tight">Page not found</h1>
      <p className="text-muted-foreground">
        This page does not exist. It may have moved. Go to{' '}
        <Link href="/projects/" className="underline">
          the list of all projects
        </Link>
        , or use the search in the header.
      </p>
    </div>
  );
}
