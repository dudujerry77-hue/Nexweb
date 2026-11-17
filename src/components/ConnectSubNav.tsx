'use client';

import Link from 'next/link';
import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { CONNECTOR_TYPES, getFeature } from '@/content/features';

export function ConnectSubNav({ activeSlug }: { activeSlug: string | null }) {
  const dasenterSlugs = CONNECTOR_TYPES.find((connector) => connector.id === 'dasenter')?.children ?? [];
  const [dasenterOpen, setDasenterOpen] = useState(dasenterSlugs.some((slug) => slug === activeSlug));

  return (
    <nav aria-label="Connector types" className="card h-fit space-y-1 p-3 lg:sticky lg:top-24">
      <p className="px-2 pb-1 text-xs font-semibold uppercase tracking-wide text-[rgb(var(--ink)_/_50%)]">Connector types</p>
      {CONNECTOR_TYPES.map((connector) => connector.children ? (
        <div key={connector.id}>
          <button
            type="button"
            aria-expanded={dasenterOpen}
            aria-controls="dasenter-connection-methods"
            onClick={() => setDasenterOpen((open) => !open)}
            className="flex w-full items-center justify-between gap-2 rounded-lg px-3 py-2.5 text-left text-sm font-medium text-[rgb(var(--ink))] transition hover:bg-[rgb(var(--bg))] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-500"
          >
            <span>{connector.label}</span>
            <span className="flex items-center gap-2 text-xs text-[rgb(var(--ink)_/_55%)]"><span>{connector.status}</span><ChevronDown className={`h-4 w-4 transition-transform ${dasenterOpen ? 'rotate-180' : ''}`} aria-hidden="true" /></span>
          </button>
          {dasenterOpen && <div id="dasenter-connection-methods" className="ml-3 space-y-1 border-l border-[rgb(var(--border))] pl-2">
            {connector.children.map((slug) => {
              const feature = getFeature(slug);
              if (!feature) return null;
              const active = activeSlug === slug;
              return <Link key={slug} href={`/connect/${slug}`} aria-current={active ? 'page' : undefined} className={`flex rounded-lg px-3 py-2 text-sm transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-500 ${active ? 'bg-accent-50 font-semibold text-accent-700 dark:bg-accent-500/10 dark:text-accent-400' : 'text-[rgb(var(--ink)_/_75%)] hover:bg-[rgb(var(--bg))]'}`}>{feature.title.replace('The Dasenter ', '').replace('Dasenter ', '')}</Link>;
            })}
          </div>}
        </div>
      ) : <Link
        key={connector.id}
        href={`/connect/${connector.slug}`}
        aria-current={activeSlug === connector.slug ? 'page' : undefined}
        className={`flex items-center justify-between gap-2 rounded-lg px-3 py-2.5 text-sm transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-500 ${activeSlug === connector.slug ? 'bg-accent-50 font-semibold text-accent-700 dark:bg-accent-500/10 dark:text-accent-400' : 'text-[rgb(var(--ink)_/_75%)] hover:bg-[rgb(var(--bg))]'}`}
      >
        <span>{connector.label}</span><span className="text-[10px] text-[rgb(var(--ink)_/_55%)]">{connector.status}</span>
      </Link>)}
    </nav>
  );
}
