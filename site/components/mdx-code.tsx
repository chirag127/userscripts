'use client';

import { Check, Copy } from 'lucide-react';
import { type ComponentPropsWithoutRef, useRef, useState } from 'react';

export function CodePre({ children, className, ...props }: ComponentPropsWithoutRef<'pre'>) {
  const preRef = useRef<HTMLPreElement>(null);
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    const text = preRef.current?.textContent ?? '';
    if (!text) return;
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1500);
    } catch {
      // Clipboard unavailable.
    }
  };

  return (
    <div className="group relative my-4">
      <pre
        ref={preRef}
        className={`overflow-x-auto rounded-lg border bg-muted/40 p-4 pr-12 text-sm ${className ?? ''}`}
        {...props}
      >
        {children}
      </pre>
      <button
        type="button"
        onClick={handleCopy}
        aria-label={copied ? 'Copied code' : 'Copy code'}
        className="absolute top-2.5 right-2.5 inline-flex size-7 items-center justify-center rounded-md border bg-background/90 text-muted-foreground transition-colors hover:bg-accent hover:text-accent-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
      >
        {copied ? <Check className="size-3.5" /> : <Copy className="size-3.5" />}
      </button>
    </div>
  );
}
