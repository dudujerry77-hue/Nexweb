'use client';

import { useCallback, useEffect, useMemo, useState } from 'react';
import { Search } from 'lucide-react';
import { CodeBlock } from '@/components/CodeBlock';
import { guides, type CheckerEntry, type ConnectorGuide, type ConnectorId } from '@/content/checkers';

// One connector is shown at a time, so nothing from another connector is ever
// mixed in. The page holds only that connector's checkers, their errors and
// how to fix them (with code only where the fix is code in the store's files).

function matches(entry: CheckerEntry, query: string): boolean {
  if (!query) return true;
  const haystack = [entry.name, ...entry.errors.flatMap((e) => [e.message, e.meaning, ...e.fix])].join(' ').toLowerCase();
  return haystack.includes(query);
}

function EntryCard({ connector, entry }: { connector: ConnectorId; entry: CheckerEntry }) {
  return (
    <article id={`${connector}-${entry.id}`} className="scroll-mt-44">
      <h4 className="text-2xl font-bold tracking-tight text-[rgb(var(--ink))]">{entry.name}</h4>

      <div className="mt-4 space-y-3">
        {entry.errors.map((e, i) => (
          <details key={i} open className="card p-5">
            <summary className="cursor-pointer list-none">
              <span className="break-words font-mono text-[13px] font-semibold leading-relaxed text-[rgb(var(--ink))]">{e.message}</span>
            </summary>
            <p className="mt-3 text-sm leading-relaxed text-[rgb(var(--ink)_/_70%)]">{e.meaning}</p>
            <p className="mt-3 text-sm font-semibold text-[rgb(var(--ink))]">How to fix it</p>
            <ol className="mt-2 list-decimal space-y-1.5 pl-5 text-sm leading-relaxed text-[rgb(var(--ink)_/_75%)]">
              {e.fix.map((step, j) => (
                <li key={j}>{step}</li>
              ))}
            </ol>
          </details>
        ))}
      </div>

      {entry.examples.length > 0 && (
        <div className="mt-5 space-y-5">
          {entry.examples.map((ex, i) => (
            <CodeBlock key={i} caption={ex.caption} language={ex.language} code={ex.code} />
          ))}
        </div>
      )}
    </article>
  );
}

function GuideView({ guide, query }: { guide: ConnectorGuide; query: string }) {
  const on = guide.on.filter((e) => matches(e, query));
  const off = guide.off.entries.filter((e) => matches(e, query));

  return (
    <div className="space-y-16">
      {on.length > 0 && (
        <section aria-labelledby={`${guide.id}-on`}>
          <h3 id={`${guide.id}-on`} className="border-b border-[rgb(var(--border))] pb-3 text-xl font-bold text-[rgb(var(--ink))]">
            Verified Reconnect ON
          </h3>
          <div className="mt-8 space-y-14">
            {on.map((e) => (
              <EntryCard key={e.id} connector={guide.id} entry={e} />
            ))}
          </div>
        </section>
      )}

      {off.length > 0 && (
        <section aria-labelledby={`${guide.id}-off`}>
          <h3 id={`${guide.id}-off`} className="border-b border-[rgb(var(--border))] pb-3 text-xl font-bold text-[rgb(var(--ink))]">
            Verified Reconnect OFF
          </h3>
          <div className="mt-8 space-y-14">
            {off.map((e) => (
              <EntryCard key={e.id} connector={guide.id} entry={e} />
            ))}
          </div>
        </section>
      )}

      {on.length === 0 && off.length === 0 && (
        <p className="rounded-xl border border-[rgb(var(--border))] p-8 text-center text-sm text-[rgb(var(--ink)_/_60%)]">
          Nothing matches that. Try a shorter part of the message, or clear the search.
        </p>
      )}
    </div>
  );
}

export function CheckerBrowser() {
  const [active, setActive] = useState<ConnectorId>('webhooks');
  const [query, setQuery] = useState('');

  const guide = useMemo(() => (guides.find((g) => g.id === active) ?? guides[0]) as ConnectorGuide, [active]);

  // #<connector>           -> that connector
  // #<connector>-<check>   -> that connector, scrolled to the check
  // #<check>               -> an older link (the dashboard's "Learn more about this check"): the first
  //                           connector that has it.
  const applyHash = useCallback(() => {
    const hash = decodeURIComponent(window.location.hash.replace(/^#/, ''));
    if (!hash) return;
    let target: { connector: ConnectorId; anchor: string } | null = null;
    for (const g of guides) {
      if (hash === g.id) target = { connector: g.id, anchor: '' };
      if ([...g.on, ...g.off.entries].some((e) => `${g.id}-${e.id}` === hash)) target = { connector: g.id, anchor: hash };
    }
    if (!target) {
      for (const g of guides) {
        if ([...g.on, ...g.off.entries].some((e) => e.id === hash)) {
          target = { connector: g.id, anchor: `${g.id}-${hash}` };
          break;
        }
      }
    }
    if (!target) return;
    setQuery('');
    setActive(target.connector);
    const anchor = target.anchor;
    if (anchor) requestAnimationFrame(() => requestAnimationFrame(() => document.getElementById(anchor)?.scrollIntoView({ behavior: 'auto', block: 'start' })));
  }, []);

  useEffect(() => {
    applyHash();
    window.addEventListener('hashchange', applyHash);
    return () => window.removeEventListener('hashchange', applyHash);
  }, [applyHash]);

  function choose(id: ConnectorId) {
    setActive(id);
    setQuery('');
    window.history.replaceState(null, '', `#${id}`);
    window.scrollTo({ top: 0, behavior: 'auto' });
  }

  return (
    <div>
      {/* Always pinned under the site header, whatever the scroll position. */}
      <div className="sticky top-16 z-20 -mx-6 border-b border-[rgb(var(--border))] bg-[rgb(var(--bg))]/90 px-6 py-3 backdrop-blur sm:-mx-8 sm:px-8">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div role="tablist" aria-label="Connector" className="flex flex-wrap gap-2">
            {guides.map((g) => (
              <button
                key={g.id}
                role="tab"
                aria-selected={g.id === active}
                type="button"
                onClick={() => choose(g.id)}
                className={`rounded-full border px-4 py-2 text-sm font-semibold transition ${
                  g.id === active
                    ? 'border-accent-500 bg-accent-50 text-accent-700'
                    : 'border-[rgb(var(--border))] bg-[rgb(var(--bg-raised))] text-[rgb(var(--ink)_/_65%)] hover:border-accent-300 hover:text-accent-700'
                }`}
              >
                {g.label}
              </button>
            ))}
          </div>
          <label className="relative block w-full sm:w-64">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[rgb(var(--ink)_/_45%)]" aria-hidden="true" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value.toLowerCase())}
              placeholder={`Search ${guide.label}…`}
              aria-label={`Search ${guide.label} checkers and error messages`}
              className="w-full rounded-lg border border-[rgb(var(--border))] bg-[rgb(var(--bg-raised))] py-2 pl-9 pr-3 text-sm text-[rgb(var(--ink))] outline-none focus:border-accent-500"
            />
          </label>
        </div>
      </div>

      <div className="mt-10">
        <GuideView guide={guide} query={query.trim()} />
      </div>
    </div>
  );
}
