import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowRight, AlertTriangle, CheckCircle2, GraduationCap } from 'lucide-react';
import { Section } from '@/components/Section';
import { FlowDiagram } from '@/components/FlowDiagram';
import { LearnMoreCard } from '@/components/LearnMoreCard';
import { CodeBlock } from '@/components/CodeBlock';
import { features, getFeature, getRelatedFeatures, CONNECTOR_SLUGS } from '@/content/features';

export function generateStaticParams() {
  return features.map((f) => ({ slug: f.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const feature = getFeature(params.slug);
  if (!feature) return {};
  return {
    title: feature.title,
    description: feature.summary,
  };
}

function Block({ heading, items }: { heading: string; items: string[] }) {
  return (
    <div>
      <h2 className="text-lg font-bold text-[rgb(var(--ink))]">{heading}</h2>
      <div className="prose-body mt-3">
        {items.map((paragraph, i) => (
          <p key={i}>{paragraph}</p>
        ))}
      </div>
    </div>
  );
}

function StepBlock({ heading, items }: { heading: string; items: string[] }) {
  return (
    <div>
      <h2 className="text-lg font-bold text-[rgb(var(--ink))]">{heading}</h2>
      <ol className="mt-4 space-y-3">
        {items.map((step, i) => (
          <li key={i} className="flex items-start gap-3">
            <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-ink-950 text-xs font-bold text-white">
              {i + 1}
            </span>
            <span className="break-words text-sm leading-relaxed text-[rgb(var(--ink)_/_75%)]">{step}</span>
          </li>
        ))}
      </ol>
    </div>
  );
}

export default function LearnMoreDetailPage({ params }: { params: { slug: string } }) {
  const feature = getFeature(params.slug);
  if (!feature) notFound();

  const related = getRelatedFeatures(feature);
  // The 7 real connectors keep their own dedicated "How to connect" page
  // (see /connect's own comment) — every other feature's tutorial is
  // rendered inline on this same page instead (below), so there's no
  // second page, and no second button, for it to link to.
  const isConnector = (CONNECTOR_SLUGS as readonly string[]).includes(feature.slug);
  const tutorial = feature.tutorial;

  return (
    <Section className="pt-12">
      <Link href="/learn-more" className="inline-flex items-center gap-1.5 text-sm font-medium text-[rgb(var(--ink)_/_60%)] hover:text-accent-700">
        <ArrowLeft className="h-4 w-4" aria-hidden="true" /> All features
      </Link>

      <div className="mt-6 max-w-3xl">
        <span className="eyebrow">{feature.category}</span>
        <h1 className="mt-4 text-3xl font-bold tracking-tight text-[rgb(var(--ink))] sm:text-4xl">{feature.title}</h1>
        <p className="mt-4 text-lg leading-relaxed text-[rgb(var(--ink)_/_60%)]">{feature.tagline}</p>
      </div>

      <div className="mt-12 max-w-3xl space-y-12">
        <Block heading="What it is" items={feature.whatIsIt} />
        <Block heading="Why it matters" items={feature.whyItMatters} />

        {feature.flow && (
          <div>
            <h2 className="mb-4 text-lg font-bold text-[rgb(var(--ink))]">How it flows</h2>
            <FlowDiagram caption={feature.flow.caption} steps={feature.flow.steps} />
          </div>
        )}

        <Block heading="How it works" items={feature.howItWorks} />
        <StepBlock heading="How to use it" items={feature.howToUse} />

        {feature.secondaryHowTo && (
          <StepBlock heading={feature.secondaryHowTo.heading} items={feature.secondaryHowTo.items} />
        )}

        <Block heading="Example" items={feature.example} />

        {feature.codeExamples && feature.codeExamples.length > 0 && (
          <div className="space-y-4">
            {feature.codeExamples.map((ex, i) => (
              <CodeBlock key={i} caption={ex.caption} language={ex.language} code={ex.code} />
            ))}
          </div>
        )}

        {feature.comingSoon && feature.comingSoon.length > 0 && (
          <div className="rounded-2xl border border-amber-200 bg-amber-50 dark:border-amber-500/30 dark:bg-amber-500/10 p-6">
            <div className="flex items-center gap-2 text-amber-900 dark:text-amber-300">
              <AlertTriangle className="h-4 w-4" aria-hidden="true" />
              <h2 className="text-sm font-bold uppercase tracking-wide">Coming soon</h2>
            </div>
            <ul className="mt-3 space-y-2">
              {feature.comingSoon.map((item, i) => (
                <li key={i} className="text-sm leading-relaxed text-amber-900/80 dark:text-amber-300/80">
                  {item}
                </li>
              ))}
            </ul>
          </div>
        )}

        <div className="rounded-2xl border border-[rgb(var(--border))] bg-[rgb(var(--bg))] p-6">
          <h2 className="text-sm font-bold uppercase tracking-wide text-[rgb(var(--ink)_/_50%)]">Important limitations</h2>
          <ul className="mt-3 space-y-2">
            {feature.limitations.map((item, i) => (
              <li key={i} className="text-sm leading-relaxed text-[rgb(var(--ink)_/_70%)]">
                {item}
              </li>
            ))}
          </ul>
        </div>

        {/* Everything above already covers what this is and how to use it
            (see "How it works" / "How to use it") — this only adds what
            isn't said anywhere else on the page: the exact prerequisites,
            a real request if there is one, and the two concrete signals
            (success / common mistake) a tutorial page used to hold alone. */}
        {!isConnector && tutorial && (
          <div className="space-y-6">
            {tutorial.whatYouNeed.length > 0 && (
              <div>
                <h2 className="text-lg font-bold text-[rgb(var(--ink))]">What you need</h2>
                <ul className="mt-3 space-y-2">
                  {tutorial.whatYouNeed.map((item, i) => (
                    <li key={i} className="flex items-start gap-2.5 text-sm leading-relaxed text-[rgb(var(--ink)_/_70%)]">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent-500" aria-hidden="true" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {tutorial.backendExamples && tutorial.backendExamples.length > 0 && (
              <div className="space-y-4">
                {tutorial.backendExamples.map((ex, i) => (
                  <CodeBlock key={i} caption={ex.caption} language={ex.language} code={ex.code} />
                ))}
              </div>
            )}

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-5 dark:border-emerald-500/30 dark:bg-emerald-500/10">
                <div className="flex items-center gap-2 text-emerald-900 dark:text-emerald-300">
                  <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                  <h2 className="text-xs font-bold uppercase tracking-wide">What success looks like</h2>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-emerald-900/80 dark:text-emerald-300/80">{tutorial.successLooksLike}</p>
              </div>
              <div className="rounded-2xl border border-amber-200 bg-amber-50 p-5 dark:border-amber-500/30 dark:bg-amber-500/10">
                <div className="flex items-center gap-2 text-amber-900 dark:text-amber-300">
                  <AlertTriangle className="h-4 w-4" aria-hidden="true" />
                  <h2 className="text-xs font-bold uppercase tracking-wide">Common mistake</h2>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-amber-900/80 dark:text-amber-300/80">{tutorial.commonMistake}</p>
              </div>
            </div>
          </div>
        )}

        {isConnector && tutorial && (
          <Link
            href={`/connect/${feature.slug}`}
            className="flex items-center justify-center gap-1.5 rounded-xl bg-ink-950 px-4 py-3 text-sm font-semibold text-white transition hover:bg-ink-950/90 dark:bg-accent-600 dark:hover:bg-accent-500"
          >
            <GraduationCap className="h-4 w-4" aria-hidden="true" /> How to connect
          </Link>
        )}
      </div>

      {related.length > 0 && (
        <div className="mt-16 border-t border-[rgb(var(--border))] pt-10">
          <p className="text-xs font-semibold uppercase tracking-wide text-[rgb(var(--ink)_/_50%)]">Related features</p>
          <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((r) => (
              <Link
                key={r.slug}
                href={`/learn-more/${r.slug}`}
                className="group card flex items-center justify-between gap-2 p-4 text-sm font-medium text-[rgb(var(--ink)_/_80%)] hover:text-accent-700"
              >
                {r.title}
                <ArrowRight className="h-3.5 w-3.5 shrink-0 opacity-40 transition group-hover:translate-x-0.5 group-hover:opacity-100" aria-hidden="true" />
              </Link>
            ))}
          </div>
        </div>
      )}

      <div className="mt-10 max-w-3xl">
        <Link href="/get-started" className="btn-primary w-full">
          Get Started <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>
    </Section>
  );
}
