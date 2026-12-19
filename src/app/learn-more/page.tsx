import type { Metadata } from 'next';
import { Section, SectionHeading } from '@/components/Section';
import { LearnMoreCard } from '@/components/LearnMoreCard';
import { features } from '@/content/features';

export const metadata: Metadata = {
  title: 'Learn More',
  description: 'Every real Dasenter feature explained: what it is, why it matters, how it works, and how to use it.',
};

const CATEGORIES = ['Core', 'Shop', 'Connectivity', 'Operations', 'Trust'] as const;

const CATEGORY_INTRO: Record<(typeof CATEGORIES)[number], string> = {
  Core: 'The data a store actually runs on: stores, products, orders.',
  Shop: 'A ready-made shop: its design, payments, domain and restaurant tools.',
  Connectivity: 'The real, documented ways a website connects to Dasenter.',
  Operations: 'What keeps a connected store visible and responsive day to day.',
  Trust: 'How Dasenter protects stores, credentials, and data.',
};

export default function LearnMorePage() {
  return (
    <Section className="pt-16">
      <SectionHeading
        eyebrow="Learn More"
        title="How Dasenter actually works"
        body="Every page here explains one real, implemented part of Dasenter what it is, why it matters, how it works, how to use it, and its honest limitations. Nothing described as available today is planned or unfinished."
      />
      <div className="mt-14 space-y-14">
        {CATEGORIES.map((category) => {
          // developer-install (DIC) is deliberately excluded from every
          // public listing — its redemption side is real, but it isn't
          // reachable by customers through the product yet, so nothing
          // customer-facing links to or lists it. The page itself still
          // exists at /learn-more/developer-install if linked directly.
          const items = features.filter((f) => f.category === category && f.slug !== 'developer-install');
          if (items.length === 0) return null;
          return (
            <div key={category}>
              <div className="flex items-baseline justify-between gap-4 border-b border-[rgb(var(--border))] pb-3">
                <h2 className="text-lg font-bold text-[rgb(var(--ink))]">{category === 'Shop' ? 'Shop & payments' : category}</h2>
                <p className="text-sm text-[rgb(var(--ink)_/_50%)]">{CATEGORY_INTRO[category]}</p>
              </div>
              <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {items.map((feature) => (
                  <LearnMoreCard key={feature.slug} feature={feature} />
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </Section>
  );
}
