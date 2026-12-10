'use client';

import {
  Children,
  isValidElement,
  type ReactElement,
  type ReactNode,
  useEffect,
  useId,
  useState,
} from 'react';

export interface TabItemProps {
  readonly label: string;
  readonly icon?: string;
  readonly children?: ReactNode;
}

export function TabItem({ children }: TabItemProps) {
  return <>{children}</>;
}

interface TabsProps {
  readonly syncKey?: string;
  readonly children?: ReactNode;
}

const SYNC_EVENT = 'oriz-tabs-sync';

function extractTabs(children: ReactNode): TabItemProps[] {
  const items: TabItemProps[] = [];
  Children.forEach(children, (child) => {
    if (isValidElement(child)) {
      const props = (child as ReactElement<Partial<TabItemProps>>).props;
      if (typeof props.label === 'string') {
        items.push({
          label: props.label,
          icon: props.icon,
          children: props.children,
        });
      }
    }
  });
  return items;
}

export function Tabs({ syncKey, children }: TabsProps) {
  const items = extractTabs(children);
  const [active, setActive] = useState(0);
  const groupId = useId();
  const labelsKey = items.map((item) => item.label).join('\u0000');

  useEffect(() => {
    if (!syncKey || items.length === 0) return;
    const labels = labelsKey.split('\u0000');
    const storageKey = `oriz-tab:${syncKey}`;
    try {
      const saved = window.localStorage.getItem(storageKey);
      if (saved) {
        const idx = labels.indexOf(saved);
        if (idx >= 0) setActive(idx);
      }
    } catch {
      // Storage blocked; keep default tab.
    }
    const onSync = (event: Event) => {
      const detail = (event as CustomEvent<{ key: string; label: string }>).detail;
      if (detail?.key !== syncKey) return;
      const idx = labels.indexOf(detail.label);
      if (idx >= 0) setActive(idx);
    };
    window.addEventListener(SYNC_EVENT, onSync);
    return () => window.removeEventListener(SYNC_EVENT, onSync);
  }, [syncKey, labelsKey, items.length]);

  if (items.length === 0) return null;

  const select = (index: number) => {
    setActive(index);
    const label = items[index]?.label;
    if (!syncKey || !label) return;
    try {
      window.localStorage.setItem(`oriz-tab:${syncKey}`, label);
    } catch {
      // Ignore storage errors.
    }
    window.dispatchEvent(new CustomEvent(SYNC_EVENT, { detail: { key: syncKey, label } }));
  };

  const current = items[active] ?? items[0];

  return (
    <div className="not-prose my-4 overflow-hidden rounded-lg border bg-card">
      <div
        role="tablist"
        aria-label={syncKey ?? 'Options'}
        className="flex flex-wrap gap-1 border-b bg-muted/50 px-2 pt-2"
      >
        {items.map((item, index) => {
          const isSelected = index === active;
          return (
            <button
              key={item.label}
              id={`${groupId}-tab-${index}`}
              type="button"
              role="tab"
              aria-selected={isSelected}
              aria-controls={`${groupId}-panel-${index}`}
              onClick={() => select(index)}
              className={`rounded-t-md border-b-2 px-3 py-1.5 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
                isSelected
                  ? 'border-primary bg-background text-foreground'
                  : 'border-transparent text-muted-foreground hover:text-foreground'
              }`}
            >
              {item.label}
            </button>
          );
        })}
      </div>
      {current && (
        <div
          id={`${groupId}-panel-${active}`}
          role="tabpanel"
          aria-labelledby={`${groupId}-tab-${active}`}
          className="prose doc-prose max-w-none p-4 dark:prose-invert"
        >
          {current.children}
        </div>
      )}
    </div>
  );
}
