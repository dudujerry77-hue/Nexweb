'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Search, X } from 'lucide-react';
import { features, CONNECTOR_SLUGS, type Feature } from '@/content/features';

const MAX_RESULTS = 6;

// Common filler words stripped out of a query before matching — without
// this, a natural question like "how do I connect the API" would need
// the words "how"/"do"/"I" to appear in the content too, which they
// usually don't, and the whole search would come back empty even though
// the real answer (the API's tutorial) is right there.
const STOPWORDS = new Set([
  'how', 'to', 'do', 'does', 'i', 'a', 'an', 'the', 'of', 'for', 'and', 'or', 'is', 'in', 'on', 'my', 'can', 'you', 'it', 'this', 'that', 'with', 'what', 'am',
]);

function tokenize(q: string): string[] {
  return q
    .toLowerCase()
    .split(/\s+/)
    .map((w) => w.replace(/[^a-z0-9]/g, ''))
    .filter((w) => w.length > 0 && !STOPWORDS.has(w));
}

/**
 * Every real section a feature's own pages actually render, labeled —
 * this is what makes "how to make webhooks supported" or "how to connect
 * the API" findable: those words live in the tutorial/capabilitySupport
 * text, not just the feature's title or one-line summary, which is all
 * the previous version of this search ever looked at.
 */
function featureSections(f: Feature): { label: string; text: string }[] {
  const sections: { label: string; text: string }[] = [
    { label: 'Title', text: f.title },
    { label: 'Summary', text: `${f.tagline} ${f.summary}` },
    { label: 'What it is', text: f.whatIsIt.join(' ') },
    { label: 'Why it matters', text: f.whyItMatters.join(' ') },
    { label: 'How it works', text: f.howItWorks.join(' ') },
    { label: 'How to use it', text: f.howToUse.join(' ') },
    { label: 'Example', text: f.example.join(' ') },
    { label: 'Limitations', text: f.limitations.join(' ') },
  ];
  if (f.comingSoon) sections.push({ label: 'Coming soon', text: f.comingSoon.join(' ') });
  if (f.tutorial) {
    sections.push({
      label: 'How to connect',
      text: [f.tutorial.whatItDoes, ...f.tutorial.whatYouNeed, ...f.tutorial.steps, ...(f.tutorial.stages ?? []).flatMap((stage) => [stage.title, stage.intro ?? '', ...stage.steps, stage.note ?? '']), ...(f.tutorial.problems ?? []).flatMap((item) => [item.question, item.answer]), f.tutorial.successLooksLike, f.tutorial.commonMistake].join(' '),
    });
    if (f.tutorial.capabilitySupport) {
      sections.push({ label: 'Making Product Push/Pull supported', text: f.tutorial.capabilitySupport });
    }
    if (f.tutorial.dataSupport) {
      sections.push({ label: 'What data actually comes through', text: f.tutorial.dataSupport });
    }
  }
  return sections;
}

interface SearchResult {
  feature: Feature;
  href: string;
  matchedSection: string | null;
}

function hrefFor(feature: Feature, matchedSection: string | null): string {
  const isConnector = (CONNECTOR_SLUGS as readonly string[]).includes(feature.slug);
  // A connector's tutorial lives on its own page (/connect/<slug>); every
  // other feature's tutorial is rendered inline further down its own
  // /learn-more page now, so there's no separate page left to link to.
  if (isConnector && (matchedSection === 'How to connect' || matchedSection === 'Making Product Push/Pull supported' || matchedSection === 'What data actually comes through')) {
    return `/connect/${feature.slug}`;
  }
  return `/learn-more/${feature.slug}`;
}

function search(query: string): SearchResult[] {
  const words = tokenize(query);
  if (words.length === 0) return [];
  const rawLower = query.trim().toLowerCase();

  const scored = features
    .filter((f) => f.slug !== 'developer-install') // hidden from every customer-facing surface, including search
    .map((f) => {
      let total = 0;
      let bestLabel: string | null = null;
      let bestLabelScore = 0;
      for (const { label, text } of featureSections(f)) {
        const lower = text.toLowerCase();
        let sectionScore = 0;
        for (const w of words) if (lower.includes(w)) sectionScore += 1;
        if (rawLower && lower.includes(rawLower)) sectionScore += 5; // exact-phrase bonus
        const weighted = label === 'Title' || label === 'Summary' ? sectionScore * 3 : sectionScore;
        total += weighted;
        if (label !== 'Title' && label !== 'Summary' && sectionScore > bestLabelScore) {
          bestLabelScore = sectionScore;
          bestLabel = label;
        }
      }
      return { feature: f, score: total, matchedSection: bestLabel };
    })
    .filter((r) => r.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, MAX_RESULTS);

  return scored.map((r) => ({ feature: r.feature, href: hrefFor(r.feature, r.matchedSection), matchedSection: r.matchedSection }));
}

export function SearchBar({ className = '' }: { className?: string }) {
  const router = useRouter();
  const [query, setQuery] = useState('');
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const results = query.trim() ? search(query) : [];

  useEffect(() => {
    function handleClick(event: MouseEvent) {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, []);

  function goToResult(href: string) {
    setOpen(false);
    setQuery('');
    inputRef.current?.blur();
    router.push(href);
  }

  function handleKeyDown(event: React.KeyboardEvent<HTMLInputElement>) {
    if (event.key === 'Escape') {
      setOpen(false);
      inputRef.current?.blur();
    } else if (event.key === 'Enter' && results[0]) {
      goToResult(results[0].href);
    }
  }

  return (
    <div ref={containerRef} className={`relative ${className}`}>
      <div className="flex items-center gap-2 rounded-xl border border-[rgb(var(--border))] bg-[rgb(var(--bg-raised))] px-3 py-2">
        <Search className="h-4 w-4 shrink-0 text-[rgb(var(--ink)_/_50%)]" aria-hidden="true" />
        <input
          ref={inputRef}
          type="search"
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setOpen(true);
          }}
          onFocus={() => setOpen(true)}
          onKeyDown={handleKeyDown}
          placeholder="Search — try “how to make webhooks supported”"
          aria-label="Search features"
          className="w-full min-w-0 bg-transparent text-sm text-[rgb(var(--ink))] outline-none placeholder:text-[rgb(var(--ink)_/_40%)]"
        />
        {query && (
          <button
            type="button"
            onClick={() => {
              setQuery('');
              inputRef.current?.focus();
            }}
            aria-label="Clear search"
            className="shrink-0 text-[rgb(var(--ink)_/_40%)] hover:text-[rgb(var(--ink))]"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        )}
      </div>

      {open && query.trim() && (
        <div className="card absolute left-0 right-0 top-full z-50 mt-2 max-h-96 overflow-y-auto p-2">
          {results.length === 0 ? (
            <p className="px-3 py-4 text-center text-sm text-[rgb(var(--ink)_/_50%)]">No features match &quot;{query.trim()}&quot;.</p>
          ) : (
            results.map((r) => (
              <Link
                key={r.feature.slug}
                href={r.href}
                onClick={() => {
                  setOpen(false);
                  setQuery('');
                }}
                className="block rounded-lg px-3 py-2.5 hover:bg-accent-50 dark:hover:bg-white/5"
              >
                <div className="flex items-center justify-between gap-2">
                  <p className="text-sm font-semibold text-[rgb(var(--ink))]">{r.feature.title}</p>
                  <span className="shrink-0 text-[10px] font-medium uppercase tracking-wide text-[rgb(var(--ink)_/_40%)]">{r.feature.category}</span>
                </div>
                <p className="mt-0.5 truncate text-xs text-[rgb(var(--ink)_/_60%)]">
                  {r.matchedSection ? <span className="font-medium text-accent-700 dark:text-accent-400">{r.matchedSection}: </span> : null}
                  {r.feature.tagline}
                </p>
              </Link>
            ))
          )}
        </div>
      )}
    </div>
  );
}
