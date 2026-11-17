import type { Metadata } from 'next';
import { Section } from '@/components/Section';
import { CheckerBrowser } from '@/components/CheckerBrowser';

export const metadata: Metadata = {
  title: 'Checker',
  description: 'Every Verify Connection checker, each error it can show, and how to fix it.',
};

export default function CheckerPage() {
  return (
    <Section className="pt-16">
      <h1 className="mb-8 text-3xl font-bold tracking-tight text-[rgb(var(--ink))] sm:text-4xl">Checker</h1>
      <CheckerBrowser />
    </Section>
  );
}
