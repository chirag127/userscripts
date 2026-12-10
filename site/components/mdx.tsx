import { Callout, CalloutContainer, CalloutDescription, CalloutTitle } from 'fumadocs-ui/components/callout';
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Code2,
  Download,
  ExternalLink,
  FileText,
  Info,
  List,
  Puzzle,
  Rocket,
  Settings,
  Star,
} from 'lucide-react';
import Link from 'next/link';
import type { AnchorHTMLAttributes, ComponentPropsWithoutRef, ReactNode } from 'react';
import { CodePre } from './mdx-code';
import { TabItem, Tabs } from './mdx-tabs';

/** External URLs and file links (such as /news/rss.xml) skip next/link, which would prefetch an RSC payload. */
function isExternalUrl(href: string): boolean {
  return /^(?:https?:|mailto:|\/\/)/i.test(href) || /\.[a-z0-9]+$/i.test(href.split(/[?#]/)[0] ?? '');
}

function renderIcon(name?: string) {
  switch (name) {
    case 'download':
      return <Download className="size-4 shrink-0" aria-hidden="true" />;
    case 'external':
      return <ExternalLink className="size-4 shrink-0" aria-hidden="true" />;
    case 'right-arrow':
      return <ArrowRight className="size-4 shrink-0" aria-hidden="true" />;
    case 'github':
    case 'npm':
    case 'pnpm':
    case 'bun':
    case 'deno':
      return <Code2 className="size-4 shrink-0" aria-hidden="true" />;
    case 'approve-check':
      return <CheckCircle2 className="size-4 shrink-0 text-primary" aria-hidden="true" />;
    case 'document':
      return <FileText className="size-4 shrink-0" aria-hidden="true" />;
    case 'open-book':
      return <BookOpen className="size-4 shrink-0" aria-hidden="true" />;
    case 'puzzle':
      return <Puzzle className="size-4 shrink-0" aria-hidden="true" />;
    case 'rocket':
      return <Rocket className="size-4 shrink-0" aria-hidden="true" />;
    case 'setting':
      return <Settings className="size-4 shrink-0" aria-hidden="true" />;
    case 'star':
      return <Star className="size-4 shrink-0" aria-hidden="true" />;
    case 'list-format':
      return <List className="size-4 shrink-0" aria-hidden="true" />;
    case 'information':
      return <Info className="size-4 shrink-0" aria-hidden="true" />;
    default:
      return null;
  }
}

interface LinkButtonProps {
  readonly href: string;
  readonly variant?: 'primary' | 'secondary' | 'minimal';
  readonly icon?: string;
  readonly iconPlacement?: 'start' | 'end';
  readonly children?: ReactNode;
}

function LinkButton({ href, variant = 'primary', icon, iconPlacement = 'end', children }: LinkButtonProps) {
  const variantClasses =
    variant === 'secondary'
      ? 'border bg-secondary text-secondary-foreground hover:bg-accent hover:text-accent-foreground'
      : variant === 'minimal'
        ? 'text-foreground hover:bg-accent hover:text-accent-foreground'
        : 'bg-primary text-primary-foreground hover:bg-primary/90';

  const className = `not-prose my-1 mr-2 inline-flex items-center gap-2 rounded-md px-4 py-2 text-sm font-medium no-underline transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${variantClasses}`;
  const iconEl = renderIcon(icon);
  const content = (
    <>
      {iconPlacement === 'start' && iconEl}
      <span>{children}</span>
      {iconPlacement !== 'start' && iconEl}
    </>
  );

  if (isExternalUrl(href)) {
    return (
      <a href={href} className={className} target="_blank" rel="noopener noreferrer">
        {content}
      </a>
    );
  }
  return (
    <Link href={href} className={className}>
      {content}
    </Link>
  );
}

function CardGrid({ children }: { readonly children?: ReactNode }) {
  return <div className="not-prose my-4 grid gap-3 sm:grid-cols-2">{children}</div>;
}

interface CardProps {
  readonly title: string;
  readonly icon?: string;
  readonly children?: ReactNode;
}

function Card({ title, icon, children }: CardProps) {
  const iconEl = renderIcon(icon);
  return (
    <div className="rounded-lg border bg-card p-4 text-card-foreground">
      <div className="flex items-start gap-2.5">
        {iconEl && <span className="mt-0.5">{iconEl}</span>}
        <div className="min-w-0 flex-1">
          <p className="text-sm font-medium leading-snug">{title}</p>
          {children ? <div className="mt-1.5 text-sm text-muted-foreground">{children}</div> : null}
        </div>
      </div>
    </div>
  );
}

interface LinkCardProps {
  readonly title: string;
  readonly description?: string;
  readonly href: string;
}

function LinkCard({ title, description, href }: LinkCardProps) {
  const className =
    'not-prose group flex items-center justify-between gap-4 rounded-lg border bg-card p-4 text-card-foreground no-underline transition-colors hover:border-foreground/30 hover:bg-accent/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring';
  const inner = (
    <>
      <div className="min-w-0">
        <p className="text-sm font-semibold group-hover:underline">{title}</p>
        {description ? <p className="mt-1 text-sm text-muted-foreground">{description}</p> : null}
      </div>
      <ArrowRight
        className="size-4 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5"
        aria-hidden="true"
      />
    </>
  );

  if (isExternalUrl(href)) {
    return (
      <a href={href} className={className} target="_blank" rel="noopener noreferrer">
        {inner}
      </a>
    );
  }
  return (
    <Link href={href} className={className}>
      {inner}
    </Link>
  );
}

interface AsideProps {
  readonly type?: 'note' | 'tip' | 'caution' | 'danger';
  readonly title?: string;
  readonly children?: ReactNode;
}

function Aside({ type = 'note', title, children }: AsideProps) {
  const mapped = type === 'caution' ? 'warning' : type === 'danger' ? 'error' : 'info';
  return (
    <Callout type={mapped} title={title}>
      {children}
    </Callout>
  );
}

interface BadgeProps {
  readonly text: string;
  readonly variant?: 'note' | 'default' | 'caution' | 'danger' | 'success' | 'tip';
}

function Badge({ text, variant = 'default' }: BadgeProps) {
  const tone =
    variant === 'caution'
      ? 'border-amber-500/40 bg-amber-500/10 text-amber-800 dark:text-amber-200'
      : variant === 'danger'
        ? 'border-destructive/40 bg-destructive/10 text-destructive'
        : variant === 'success'
          ? 'border-emerald-500/40 bg-emerald-500/10 text-emerald-800 dark:text-emerald-200'
          : 'border-border bg-secondary text-secondary-foreground';

  return (
    <span
      className={`not-prose inline-flex items-center rounded-md border px-2 py-0.5 text-xs font-medium ${tone}`}
    >
      {text}
    </span>
  );
}

function Steps({ children }: { readonly children?: ReactNode }) {
  return <div className="oriz-steps my-4 rounded-lg border bg-card/40 px-4 py-1">{children}</div>;
}

function FileTree({ children }: { readonly children?: ReactNode }) {
  return (
    <div className="file-tree not-prose my-4 overflow-x-auto rounded-lg border bg-muted/30 p-4">
      {children}
    </div>
  );
}

function MdxLink({ href = '', children, ...props }: AnchorHTMLAttributes<HTMLAnchorElement>) {
  if (!href || href.startsWith('#')) {
    return (
      <a href={href} {...props}>
        {children}
      </a>
    );
  }
  if (isExternalUrl(href)) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" {...props}>
        {children}
      </a>
    );
  }
  return (
    <Link href={href} {...props}>
      {children}
    </Link>
  );
}

function MdxTable({ children, className, ...props }: ComponentPropsWithoutRef<'table'>) {
  return (
    <div className="my-4 w-full overflow-x-auto rounded-lg border">
      <table className={`m-0 w-full text-sm ${className ?? ''}`} {...props}>
        {children}
      </table>
    </div>
  );
}

export function getMDXComponents() {
  return {
    a: MdxLink,
    pre: CodePre,
    table: MdxTable,
    Callout,
    CalloutContainer,
    CalloutTitle,
    CalloutDescription,
    Aside,
    Badge,
    Card,
    Cards: CardGrid,
    CardGrid,
    LinkCard,
    LinkButton,
    Steps,
    Tabs,
    TabItem,
    FileTree,
  };
}
