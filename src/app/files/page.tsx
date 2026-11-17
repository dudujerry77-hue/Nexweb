import type { Metadata } from 'next';
import { Section } from '@/components/Section';
import { FilesBrowser } from '@/components/FilesBrowser';

export const metadata: Metadata = {
  title: 'Files',
  description: 'Real files to download and use to test a Dasenter connection.',
};

export default function FilesPage() {
  return (
    <Section className="pt-16">
      <h1 className="mb-8 text-3xl font-bold tracking-tight text-[rgb(var(--ink))] sm:text-4xl">Files</h1>
      <FilesBrowser />
    </Section>
  );
}
