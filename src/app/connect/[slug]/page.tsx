import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowRight, ArrowLeft, CheckCircle2, AlertTriangle, ArrowUpRight, Zap, Database } from 'lucide-react';
import { Section } from '@/components/Section';
import { CodeBlock } from '@/components/CodeBlock';
import { ExpandableCode } from '@/components/ExpandableCode';
import { GuideCosts, GuideProblems, GuideStages } from '@/components/PaymentGuide';
import { getFeature, CONNECTOR_SLUGS } from '@/content/features';

export function generateStaticParams() {
  return CONNECTOR_SLUGS.map((slug) => ({ slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const feature = getFeature(params.slug);
  if (!feature?.tutorial) return {};
  return {
    title: `How to connect: ${feature.title}`,
    description: feature.tutorial.whatItDoes,
  };
}

// One real page per connection method (previously all lived on one long
// /connect page with in-page anchors) — a direct link to e.g.
// /connect/api now lands exactly on that connector, with its own title,
// its own metadata, and next/prev connector navigation, rather than a
// scroll position on a shared page. Connector type navigation lives in
// the site Sidebar.
export default function ConnectDetailPage({ params }: { params: { slug: string } }) {
  if (!(CONNECTOR_SLUGS as readonly string[]).includes(params.slug)) notFound();
  const feature = getFeature(params.slug);
  if (!feature?.tutorial) notFound();
  const tutorial = feature.tutorial;

  const index = (CONNECTOR_SLUGS as readonly string[]).indexOf(params.slug);
  const prevSlug = index > 0 ? CONNECTOR_SLUGS[index - 1] : null;
  const nextSlug = index < CONNECTOR_SLUGS.length - 1 ? CONNECTOR_SLUGS[index + 1] : null;
  const prevFeature = prevSlug ? getFeature(prevSlug) : null;
  const nextFeature = nextSlug ? getFeature(nextSlug) : null;

  return (
      <Section className="pt-10 pb-24">
        <div>
        <div className="min-w-0">
        <div className="max-w-3xl">
          <Link href="/connect" className="inline-flex items-center gap-1.5 text-sm font-medium text-[rgb(var(--ink)_/_60%)] hover:text-accent-700">
            <ArrowLeft className="h-4 w-4" aria-hidden="true" /> All connectors
          </Link>
          <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
            <span className="text-xs font-bold uppercase tracking-wide text-[rgb(var(--ink)_/_40%)]">
              {index + 1} of {CONNECTOR_SLUGS.length}
            </span>
            <Link
              href={`/learn-more/${feature.slug}`}
              className="inline-flex items-center gap-1 text-sm font-medium text-accent-700 hover:text-accent-800 dark:text-accent-400 dark:hover:text-accent-300"
            >
              Full {feature.title} page <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>
          <h1 className="mt-3 text-3xl font-bold tracking-tight text-[rgb(var(--ink))] sm:text-4xl">{feature.title}</h1>
          <p className="mt-3 max-w-2xl text-lg leading-relaxed text-[rgb(var(--ink)_/_65%)]">{tutorial.whatItDoes}</p>
        </div>

        <div className="mt-10 max-w-3xl space-y-8">
          <div>
            <h2 className="text-base font-bold text-[rgb(var(--ink))]">What you need</h2>
            <ul className="mt-3 space-y-2">
              {tutorial.whatYouNeed.map((item, j) => (
                <li key={j} className="flex items-start gap-2.5 text-sm leading-relaxed text-[rgb(var(--ink)_/_70%)]">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent-500" aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          {tutorial.stages && <GuideStages stages={tutorial.stages} />}

          {tutorial.steps.length > 0 && <div>
            <h2 className="text-base font-bold text-[rgb(var(--ink))]">Steps</h2>
            <ol className="mt-4 space-y-3">
              {tutorial.steps.map((step, j) => (
                <li key={j} className="flex items-start gap-3">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-ink-950 text-xs font-bold text-white">
                    {j + 1}
                  </span>
                  <span className="break-words text-sm leading-relaxed text-[rgb(var(--ink)_/_75%)]">{step}</span>
                </li>
              ))}
            </ol>
          </div>}

          {tutorial.backendExamples && tutorial.backendExamples.length > 0 && (
            <div>
              <h2 className="mb-4 text-base font-bold text-[rgb(var(--ink))]">
                {tutorial.backendExamples.length > 1 ? 'Real examples' : 'Real example'}
              </h2>
              <div className="space-y-4">
                {tutorial.backendExamples.map((example, j) => (
                  <CodeBlock key={j} caption={example.caption} language={example.language} code={example.code} />
                ))}
              </div>
            </div>
          )}

          <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-6 dark:border-emerald-500/30 dark:bg-emerald-500/10">
            <div className="flex items-center gap-2 text-emerald-900 dark:text-emerald-300">
              <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
              <h2 className="text-sm font-bold uppercase tracking-wide">What success looks like</h2>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-emerald-900/80 dark:text-emerald-300/80">{tutorial.successLooksLike}</p>
          </div>

          <div className="rounded-2xl border border-amber-200 bg-amber-50 p-6 dark:border-amber-500/30 dark:bg-amber-500/10">
            <div className="flex items-center gap-2 text-amber-900 dark:text-amber-300">
              <AlertTriangle className="h-4 w-4" aria-hidden="true" />
              <h2 className="text-sm font-bold uppercase tracking-wide">Common mistake</h2>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-amber-900/80 dark:text-amber-300/80">{tutorial.commonMistake}</p>
          </div>

          {tutorial.costs && <GuideCosts costs={tutorial.costs} />}
          {tutorial.problems && <GuideProblems problems={tutorial.problems} />}

          {tutorial.capabilitySupport && (
            <div className="rounded-2xl border border-sky-200 bg-sky-50 p-6 dark:border-sky-500/30 dark:bg-sky-500/10">
              <div className="flex items-center gap-2 text-sky-900 dark:text-sky-300">
                <Zap className="h-4 w-4" aria-hidden="true" />
                <h2 className="text-sm font-bold uppercase tracking-wide">Making Product Push/Pull supported</h2>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-sky-900/80 dark:text-sky-300/80">{tutorial.capabilitySupport}</p>
              {tutorial.capabilitySupportCode && (
                <div className="text-sky-900 dark:text-sky-300">
                  <ExpandableCode examples={tutorial.capabilitySupportCode} />
                </div>
              )}
            </div>
          )}

          {tutorial.dataSupport && (
            <div className="rounded-2xl border border-violet-200 bg-violet-50 p-6 dark:border-violet-500/30 dark:bg-violet-500/10">
              <div className="flex items-center gap-2 text-violet-900 dark:text-violet-300">
                <Database className="h-4 w-4" aria-hidden="true" />
                <h2 className="text-sm font-bold uppercase tracking-wide">What data actually comes through</h2>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-violet-900/80 dark:text-violet-300/80">{tutorial.dataSupport}</p>
            </div>
          )}

          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[rgb(var(--border))] pt-8">
            {prevFeature ? (
              <Link href={`/connect/${prevFeature.slug}`} className="inline-flex items-center gap-1.5 text-sm font-medium text-[rgb(var(--ink)_/_60%)] hover:text-accent-700">
                <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" /> {prevFeature.title}
              </Link>
            ) : (
              <span />
            )}
            {nextFeature && (
              <Link href={`/connect/${nextFeature.slug}`} className="inline-flex items-center gap-1.5 text-sm font-medium text-[rgb(var(--ink)_/_60%)] hover:text-accent-700">
                Next: {nextFeature.title} <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            )}
          </div>
        </div>
        </div>
        </div>
      </Section>
  );
}
