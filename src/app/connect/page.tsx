import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { Section } from '@/components/Section';
import { ConnectSubNav } from '@/components/ConnectSubNav';
import { CONNECTOR_TYPES, getFeature } from '@/content/features';

export const metadata: Metadata = {
  title: 'How to connect',
  description: 'Step-by-step guides for all six ways to connect a website, app, developer, or shop site to Dasenter.',
};

export default function ConnectIndexPage() {
  return (
    <Section className="pt-12 pb-24">
      <div className="max-w-3xl">
        <span className="eyebrow">Tutorials</span>
        <h1 className="mt-4 text-3xl font-bold tracking-tight text-[rgb(var(--ink))] sm:text-4xl">How to connect a store</h1>
        <p className="mt-4 text-lg leading-relaxed text-[rgb(var(--ink)_/_60%)]">
          Pick the connection that matches your setup. Dasenter has three connection methods; the other options cover a frontend-only website, Shopify, WooCommerce, a developer request, or a Dasenter shop site.
        </p>
      </div>

      <div className="mt-10 grid items-start gap-6 lg:grid-cols-[240px_minmax(0,1fr)]">
        <ConnectSubNav activeSlug={null} />
        <div className="grid min-w-0 gap-4 sm:grid-cols-2">
          {CONNECTOR_TYPES.map((connector) => {
            const feature = connector.slug ? getFeature(connector.slug) : null;
            const description = connector.children
              ? 'Connect your own backend using the Dasenter API or Webhooks, or add the JavaScript SDK to monitor a website.'
              : feature?.tutorial?.whatItDoes ?? '';
            return <article key={connector.id} className="card flex h-full flex-col p-5">
              <div className="flex items-start justify-between gap-3">
                <h2 className="font-bold text-[rgb(var(--ink))]">{connector.label}</h2>
                <span className="shrink-0 rounded-full bg-[rgb(var(--bg))] px-2.5 py-1 text-[10px] font-semibold text-[rgb(var(--ink)_/_60%)]">{connector.status}</span>
              </div>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-[rgb(var(--ink)_/_65%)]">{description}</p>
              {connector.children ? <div className="mt-4 space-y-2 border-t border-[rgb(var(--border))] pt-3">
                {connector.children.map((slug) => {
                  const child = getFeature(slug);
                  return child && <Link key={slug} href={`/connect/${slug}`} className="flex items-center justify-between gap-2 rounded-lg px-2 py-2 text-sm font-medium text-accent-700 transition hover:bg-[rgb(var(--bg))] dark:text-accent-400">
                    {child.title.replace('The Dasenter ', '').replace('Dasenter ', '')}<ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>;
                })}
              </div> : connector.slug ? <Link href={`/connect/${connector.slug}`} className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-accent-700 hover:text-accent-800 dark:text-accent-400">
                View guide <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link> : null}
            </article>;
          })}
        </div>
      </div>
    </Section>
  );
}
