import Link from 'next/link';
import { ArrowRight, ArrowUpRight, Check } from 'lucide-react';
import { Section, SectionHeading } from '@/components/Section';
import { CompareDiagram } from '@/components/CompareDiagram';
import { FlowDiagram } from '@/components/FlowDiagram';
import { LearnMoreCard } from '@/components/LearnMoreCard';
import { getFeature } from '@/content/features';
import { DASENTER_APP_URL, NEXWEB_SITE_URL } from '@/lib/site';

const CENTRALIZES = [
  'Stores',
  'Products',
  'Orders',
  'Customers',
  'Inventory',
  'Integrations',
  'Notifications',
  'Analytics',
  'Reports & Monitoring',
  'APIs',
  'Webhooks',
  'Website connections',
  'Product synchronization',
];

const WHY_DASENTER = [
  'One login, one dashboard for every connected store not one per website.',
  'Products created once and explicitly synced to a connected website, never duplicated.',
  'Every order from every connected store lands in the same place, correctly attributed.',
  'Real website errors and crashes surface automatically, grouped, not buried in a log file.',
  'A repeating reminder makes sure a new order is never quietly missed.',
  'A documented API and signed webhooks for a developer to connect their own backend on their own terms.',
];

const HIGHLIGHT_SLUGS = ['products', 'product-sync', 'orders', 'integrations', 'javascript-sdk'];

// The shop-site path: a merchant without a website gets a public shop at <name>.dasenter.com.
const SHOP_STEPS = [
  { title: 'Create your shop', body: 'Choose a shop template, add your products, and set the payment method your customers will use.' },
  { title: 'Share your shop link', body: 'Publish your public shop so customers can browse your products and place orders.' },
  { title: 'Receive and manage orders', body: 'Customers can order through WhatsApp or pay with your configured Paystack account. Manage products and orders in Dasenter.' },
];

// Keep in step with the app's billing prices (packages/core/billingPricing.ts in the Dasenter repo).
const STORE_CONNECTION_PLANS = [
  { name: 'Free', price: 'Free', tagline: 'One store for two months, then read-only access.', features: ['1 store', 'Connect your existing website'] },
  { name: 'Paid', price: '₦7,000/month', tagline: 'For one connected store.', features: ['1 store', 'Connect your existing website', 'Order and product management', 'Developer requests and worker access'] },
  { name: 'Custom', price: 'Contact us', tagline: 'For multiple connected stores.', features: ['Multiple stores', 'Connect your existing websites', 'Order and product management'] },
];

const WEBSITE_JSON_LD = JSON.stringify({
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  name: 'Dasenter',
  alternateName: 'dasenter.com',
  url: `${NEXWEB_SITE_URL}/`,
}).replace(/</g, '\\u003c');

const GET_STARTED_STEPS = [
  'Create an account and log in.',
  'Create your first store.',
  'Open Integrations and choose how your website will connect.',
  'Follow the real setup instructions and wire them into your website.',
  'Wait for genuine verification then start managing products and orders.',
];

export default function HomePage() {
  const highlights = HIGHLIGHT_SLUGS.map((slug) => getFeature(slug)).filter(Boolean);

  return (
    <>
      {/* Hero */}
      <Section className="pb-12 pt-16 sm:pt-24">
        <div className="mx-auto max-w-3xl text-center">
          <span className="eyebrow">One control center for your connected websites and stores</span>
          <h1 className="mt-6 text-4xl font-bold tracking-tight text-[rgb(var(--ink))] sm:text-5xl lg:text-6xl">
            Every store you run.
            <br />
            <span className="text-accent-600">One dashboard that actually knows it.</span>
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-[rgb(var(--ink)_/_60%)]">
            Dasenter connects to the websites, apps, and backends you already run through a documented API, signed
            webhooks, or a lightweight SDK and centralizes their orders, products, integrations, and monitoring in
            one operational layer. The website stays the storefront. Dasenter becomes the control center behind it.
          </p>
          <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
            <Link href="/get-started" className="btn-primary">
              Get Started <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link href="/learn-more" className="btn-secondary">
              Learn how it works
            </Link>
          </div>
        </div>
      </Section>

      {/* Positioning */}
      <Section className="pt-0">
        <SectionHeading
          eyebrow="Not another admin dashboard"
          title="A normal dashboard manages one website. Dasenter manages the business behind all of them."
          body="A typical website dashboard is scoped to one system, one site, one admin panel, one inbox for orders. Dasenter is built as the layer that sits above that: a central place where a business connects every storefront it runs and manages the operational data behind all of them together."
        />
        <div className="mt-10">
          <CompareDiagram />
        </div>
      </Section>

      {/* Centralizes */}
      <Section className="bg-[rgb(var(--bg-raised))]">
        <SectionHeading center title="What Dasenter centralizes" body="Only what is actually implemented nothing invented." />
        <div className="mx-auto mt-10 flex max-w-3xl flex-wrap justify-center gap-3">
          {CENTRALIZES.map((item) => (
            <span
              key={item}
              className="inline-flex items-center gap-2 rounded-full border border-[rgb(var(--border))] bg-[rgb(var(--bg))] px-4 py-2 text-sm font-medium text-[rgb(var(--ink)_/_80%)]"
            >
              <Check className="h-3.5 w-3.5 text-accent-600" aria-hidden="true" /> {item}
            </span>
          ))}
        </div>
      </Section>

      {/* Operational layer */}
      <Section>
        <SectionHeading
          eyebrow="How it fits together"
          title="The website stays the storefront. Dasenter becomes the operational layer."
          body="Dasenter doesn't replace your website or your checkout it sits behind it, receiving what your own backend chooses to send it."
        />
        <div className="mt-10 grid gap-6 xl:grid-cols-3">
          <FlowDiagram
            caption="General flow"
            steps={[
              { label: 'Customer' },
              { label: 'Business website' },
              { label: 'Website backend / API' },
              { label: 'Dasenter' },
              { label: 'Central dashboard' },
            ]}
          />
          <FlowDiagram
            caption="Product Push"
            steps={[{ label: 'Dasenter' }, { label: 'Product Push' }, { label: 'Connected website backend' }, { label: 'Website' }]}
          />
          <FlowDiagram
            caption="Product Pull"
            steps={[
              { label: 'Connected website backend' },
              { label: 'Product Pull' },
              { label: 'Dasenter' },
              { label: 'Product cards' },
            ]}
          />
        </div>
      </Section>

      {/* GG real example */}
      <Section className="bg-[rgb(var(--bg-raised))]">
        <SectionHeading eyebrow="A real, tested example" title="GrubGlass" />
        <div className="mt-8 grid gap-8 lg:grid-cols-2 lg:items-start">
          <div className="prose-body">
            <p>
              GG is a real storefront connected to Dasenter during development not a hypothetical. Its frontend, backend,
              and the Dasenter dashboard are three separate, real local services:
            </p>
            <ul className="mt-4 space-y-2 text-sm text-[rgb(var(--ink)_/_70%)]">
              <li>
                <span className="font-semibold text-[rgb(var(--ink))]">GG frontend</span> — <code className="text-accent-700">http://127.0.0.1:5500/</code>
              </li>
              <li>
                <span className="font-semibold text-[rgb(var(--ink))]">GG backend</span> — <code className="text-accent-700">http://127.0.0.1:4000/</code>
              </li>
              <li>
                <span className="font-semibold text-[rgb(var(--ink))]">Dasenter</span> — <code className="text-accent-700">http://localhost:3001/</code>
              </li>
            </ul>
            <p className="mt-4">
              A product created in Dasenter is explicitly pushed as a signed request to the GG backend, which writes it
              to its own product list and serves it to the GG frontend. Re-pushing the same SKU updates that product
              rather than duplicating it, and Pull can bring GG&apos;s current product list back into Dasenter at any
              time including restoring a product that was removed locally. On checkout, the GG backend sends the
              order directly to Dasenter&apos;s order endpoint, and it appears in the Dasenter Orders page for that store.
              Every signed request is verified an incorrectly signed one is rejected outright.
            </p>
          </div>
          <FlowDiagram
            caption="Tested against the real GG backend"
            steps={[
              { label: 'Dasenter', detail: 'signed product request' },
              { label: 'GG backend', detail: 'writes products.json' },
              { label: 'GG frontend', detail: 'displays product' },
            ]}
          />
        </div>
      </Section>

      {/* Feature highlights */}
      <Section>
        <SectionHeading eyebrow="See how each piece works" title="Learn how Dasenter actually does this" />
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {highlights.map((feature) => feature && <LearnMoreCard key={feature.slug} feature={feature} />)}
        </div>
        <div className="mt-8 text-center">
          <Link href="/learn-more" className="inline-flex items-center gap-1.5 text-sm font-semibold text-[rgb(var(--ink))] hover:text-accent-700">
            View every feature <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </Section>

      {/* Why Dasenter */}
      <Section className="bg-[rgb(var(--bg-raised))]">
        <SectionHeading eyebrow="Why Dasenter" title="Less jumping between systems, more confidence in what you see" />
        <div className="mt-10 grid gap-4 sm:grid-cols-2">
          {WHY_DASENTER.map((point) => (
            <div key={point} className="flex items-start gap-3 rounded-xl border border-[rgb(var(--border))] bg-[rgb(var(--bg))] p-4">
              <Check className="mt-0.5 h-4 w-4 shrink-0 text-accent-600" aria-hidden="true" />
              <p className="text-sm leading-relaxed text-[rgb(var(--ink)_/_75%)]">{point}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* How to use */}
      <Section>
        <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
          <div>
            <SectionHeading eyebrow="Getting started" title="From zero to your first connected store" />
            <ol className="mt-8 space-y-4">
              {GET_STARTED_STEPS.map((step, i) => (
                <li key={step} className="flex items-start gap-3">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-ink-950 text-xs font-bold text-white">
                    {i + 1}
                  </span>
                  <span className="text-sm leading-relaxed text-[rgb(var(--ink)_/_75%)]">{step}</span>
                </li>
              ))}
            </ol>
            <Link href="/get-started" className="btn-primary mt-8">
              See the full walkthrough <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
          <div className="card p-8">
            <p className="text-xs font-semibold uppercase tracking-wide text-accent-600">Pending → Connected</p>
            <p className="mt-3 text-sm leading-relaxed text-[rgb(var(--ink)_/_70%)]">
              Setting up an integration is never the same as being connected. Dasenter shows a store as{' '}
              <span className="font-semibold text-[rgb(var(--ink))]">Pending</span> until it actually receives a genuine request
              from your website, and only then shows{' '}
              <span className="font-semibold text-[rgb(var(--ink))]">Connected</span>. See{' '}
              <Link href="/learn-more/integrations" className="text-accent-700 underline underline-offset-2">
                how integrations work
              </Link>{' '}
              for the full lifecycle, including Paused and Disconnected.
            </p>
          </div>
        </div>
      </Section>

      {/* Shop sites */}
      <Section id="shop" className="bg-[rgb(var(--bg-raised))]">
        <SectionHeading
          center
          eyebrow="No website yet?"
          title="Create your shop. Take orders on WhatsApp or Paystack."
          body="Choose a storefront, add your products, and share your public shop link. Customers can order through WhatsApp or pay online with your Paystack account, while you manage your shop in Dasenter."
        />
        <div className="mt-10 grid gap-5 sm:grid-cols-3">
          {SHOP_STEPS.map((step, index) => (
            <div key={step.title} className="card p-6">
              <div className="mb-3 text-sm font-semibold text-accent-700 dark:text-accent-400">Step {index + 1}</div>
              <h3 className="mb-2 font-semibold text-[rgb(var(--ink))]">{step.title}</h3>
              <p className="text-sm leading-relaxed text-[rgb(var(--ink)_/_60%)]">{step.body}</p>
            </div>
          ))}
        </div>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          <a href={`${DASENTER_APP_URL}/register`} className="btn-primary">
            Create your shop <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </a>
          <Link href="/stores" className="btn-secondary">
            Browse shops
          </Link>
        </div>
      </Section>

      {/* Pricing */}
      <Section id="pricing">
        <SectionHeading center eyebrow="Pricing" title="Connect an existing store" body="Bring your existing website or app into the Dasenter dashboard." />
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {STORE_CONNECTION_PLANS.map((plan) => (
            <article key={plan.name} className="card flex flex-col p-6">
              <h3 className="font-semibold text-[rgb(var(--ink))]">{plan.name}</h3>
              <div className="mt-2 text-2xl font-bold text-[rgb(var(--ink))]">{plan.price}</div>
              <p className="mt-1 text-sm text-[rgb(var(--ink)_/_60%)]">{plan.tagline}</p>
              <ul className="mt-4 flex-1 space-y-2 text-sm text-[rgb(var(--ink)_/_80%)]">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-2">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-accent-600" aria-hidden="true" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
        <p className="mx-auto mt-6 max-w-3xl text-center text-sm text-[rgb(var(--ink)_/_60%)]">
          For developer-built connections, Dasenter provides an API, signed webhooks, and a JavaScript SDK so your website or app can send store data to the dashboard.
        </p>
      </Section>

      {/* Final CTA */}
      <Section className="pb-24">
        <div className="card flex flex-col items-center gap-6 bg-ink-950 px-8 py-14 text-center shadow-glow">
          <h2 className="max-w-xl text-2xl font-bold text-white sm:text-3xl">Ready to connect your first store?</h2>
          <p className="max-w-lg text-sm leading-relaxed text-white/60">
            Start with the walkthrough, or open the dashboard directly if you already know where you&apos;re going.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <Link href="/get-started" className="inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-semibold text-ink-950 transition hover:bg-accent-100">
              Get Started <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <a
              href={DASENTER_APP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-white/20 px-5 py-3 text-sm font-semibold text-white transition hover:border-white/40"
            >
              Open Dashboard <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </Section>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: WEBSITE_JSON_LD }} />
    </>
  );
}
