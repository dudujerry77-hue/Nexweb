'use client';

import Link from 'next/link';
import { X, ArrowUpRight } from 'lucide-react';
import { DASENTER_APP_URL } from '@/lib/site';

const NAV_LINKS = [
  { href: '/learn-more', label: 'Learn More' },
  { href: '/connect', label: 'Connections' },
  { href: '/learn-more/security', label: 'Security' },
  { href: '/#pricing', label: 'Pricing' },
  { href: '/stores', label: 'Find a shop' },
];

/**
 * The site's real navigation now lives here, not in the top bar — on a
 * large screen this stays permanently open at the left (see Nav's
 * `lg:pl-64` content offset); on a small screen it's an off-canvas drawer
 * toggled by the top bar's menu button, closing itself on any link click
 * or backdrop tap.
 */
export function Sidebar({ open, onClose }: { open: boolean; onClose: () => void }) {
  return (
    <aside
      className={`fixed inset-y-0 left-0 z-50 flex w-64 flex-col border-r border-[rgb(var(--border))] bg-[rgb(var(--bg))] transition-transform duration-200 lg:translate-x-0 ${
        open ? 'translate-x-0' : '-translate-x-full'
      }`}
    >
      <div className="flex h-16 items-center justify-between px-5">
        <Link href="/" onClick={onClose} className="flex items-center gap-2 text-base font-bold tracking-tight text-[rgb(var(--ink))]">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-ink-950 text-sm font-black text-white">D</span>
          Dasenter
        </Link>
        <button
          type="button"
          onClick={onClose}
          className="inline-flex items-center justify-center rounded-lg p-2 text-[rgb(var(--ink)_/_70%)] lg:hidden"
          aria-label="Close menu"
        >
          <X className="h-5 w-5" aria-hidden="true" />
        </button>
      </div>

      <nav className="flex flex-1 flex-col gap-1 overflow-y-auto px-3 py-4">
        {NAV_LINKS.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            onClick={onClose}
            className="rounded-lg px-3 py-2.5 text-sm font-medium text-[rgb(var(--ink)_/_80%)] transition hover:bg-accent-50 hover:text-accent-700 dark:hover:bg-accent-500/10"
          >
            {link.label}
          </Link>
        ))}
        <a
          href={DASENTER_APP_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-1.5 rounded-lg px-3 py-2.5 text-sm font-medium text-[rgb(var(--ink)_/_80%)] transition hover:bg-accent-50 hover:text-accent-700 dark:hover:bg-accent-500/10"
        >
          Open Dashboard <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
        </a>
      </nav>
    </aside>
  );
}
