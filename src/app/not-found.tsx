import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { Section } from '@/components/Section';

export default function NotFound() {
  return (
    <Section className="flex min-h-[60vh] flex-col items-center justify-center text-center">
      <p className="text-sm font-semibold uppercase tracking-wide text-accent-600">404</p>
      <h1 className="mt-3 text-3xl font-bold text-[rgb(var(--ink))]">This page doesn&apos;t exist</h1>
      <p className="mt-3 max-w-md text-sm leading-relaxed text-[rgb(var(--ink)_/_60%)]">
        The page you&apos;re looking for may have moved. Try the homepage or browse every real Dasenter feature from Learn
        More.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-4">
        <Link href="/" className="btn-primary">
          Back home
        </Link>
        <Link href="/learn-more" className="btn-secondary">
          Learn More <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>
    </Section>
  );
}
