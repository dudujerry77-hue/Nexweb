'use client';

import { useState } from 'react';
import { ChevronDown, ChevronRight } from 'lucide-react';
import { CodeBlock } from '@/components/CodeBlock';
import type { CodeExample } from '@/content/features';

interface ExpandableCodeProps {
  label?: string;
  examples: CodeExample[];
}

// Sits at the bottom of a description card (capabilitySupport/dataSupport)
// — the description itself never changes, this just adds a real,
// runnable implementation underneath it on demand, collapsed by default
// so the card doesn't get long for someone who just wants the plain-text
// answer.
export function ExpandableCode({ label = 'See real code example', examples }: ExpandableCodeProps) {
  const [open, setOpen] = useState(false);

  if (examples.length === 0) return null;

  return (
    <div className="mt-4">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="inline-flex items-center gap-1 text-sm font-semibold text-current underline underline-offset-2 hover:no-underline"
      >
        {open ? <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" /> : <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />}
        {open ? 'Hide code example' : label}
      </button>
      {open && (
        <div className="mt-3 space-y-4">
          {examples.map((ex, i) => (
            <CodeBlock key={i} caption={ex.caption} language={ex.language} code={ex.code} />
          ))}
        </div>
      )}
    </div>
  );
}
