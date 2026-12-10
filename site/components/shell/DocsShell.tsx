'use client';

import {
  SiteShell as KitShell,
  type ShellLinkProps,
  type SiteFooterProps,
  type SiteNav,
} from '@chirag127/layout';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import type { ReactNode } from 'react';

/** next/link for pages; a plain <a> for files such as /llms.txt, which have no RSC payload to prefetch. */
function ShellLink({ href, ...props }: ShellLinkProps) {
  if (/\.[a-z0-9]+$/i.test(href.split(/[?#]/)[0] ?? '')) return <a href={href} {...props} />;
  return <Link href={href} {...props} />;
}

interface DocsShellProps {
  readonly brandName: string;
  readonly nav: SiteNav;
  readonly footer: Omit<SiteFooterProps, 'linkComponent'>;
  readonly brandIcon: ReactNode;
  readonly children: ReactNode;
}

export function DocsShell({ brandName, nav, footer, brandIcon, children }: DocsShellProps) {
  const pathname = usePathname() ?? '/';
  const router = useRouter();

  return (
    <div className="oriz-shell">
      <KitShell
        brand={{ name: brandName, href: '/', icon: brandIcon }}
        nav={nav}
        currentPath={pathname}
        linkComponent={ShellLink}
        footer={footer}
        search={{
          enabled: true,
          bundlePath: '/pagefind/',
          placeholder: 'Search userscripts and docs...',
          label: 'Search',
          onNavigate: (url) => {
            if (/^https?:\/\//i.test(url)) {
              window.location.assign(url);
            } else {
              router.push(url);
            }
          },
        }}
        contentWidth="default"
        mainClassName="block"
      >
        {children}
      </KitShell>
    </div>
  );
}
