import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import type { Feature } from '@/content/features';

export function LearnMoreCard({ feature }: { feature: Feature }) {
  return (
    <Link
      href={`/learn-more/${feature.slug}`}
      className="card group flex flex-col p-6 transition hover:-translate-y-0.5 hover:shadow-glow"
    >
      <p className="text-xs font-semibold uppercase tracking-wide text-accent-600">{feature.category}</p>
      <h3 className="mt-2 text-lg font-bold text-[rgb(var(--ink))]">{feature.title}</h3>
      <p className="mt-2 flex-1 text-sm leading-relaxed text-[rgb(var(--ink)_/_60%)]">{feature.summary}</p>
      <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-[rgb(var(--ink))] group-hover:text-accent-700">
        Learn more <ArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5" aria-hidden="true" />
      </span>
    </Link>
  );
}
