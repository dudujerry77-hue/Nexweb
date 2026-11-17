'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Menu } from 'lucide-react';
import { ThemeToggle } from '@/components/ThemeToggle';
import { SearchBar } from '@/components/SearchBar';
import { Sidebar } from '@/components/Sidebar';

// The site's real navigation (Learn More, Connections, Security, Open
// Dashboard) lives in the Sidebar now — see that component. This top bar
// is deliberately down to just the 3 things worth reaching from anywhere
// without opening the menu: search, the theme toggle, and the one
// conversion-oriented CTA. Everything else used to also live here and,
// combined, no longer fit a real 768px-wide screen without forcing the
// whole page to scroll sideways.
export function Nav({ children }: { children: React.ReactNode }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <>
      <Sidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} />
      {sidebarOpen && (
        <div className="fixed inset-0 z-40 bg-black/40 lg:hidden" onClick={() => setSidebarOpen(false)} aria-hidden="true" />
      )}

      {/* Reserves the sidebar's own width on a large screen, where it
          stays permanently open rather than behaving like a drawer. */}
      <div className="lg:pl-64">
        <header className="sticky top-0 z-30 border-b border-[rgb(var(--border))] bg-[rgb(var(--bg))]/85 backdrop-blur">
          {/* Deliberately NOT .container-page here — that class centers a
              max-width box, which on a wide screen left a large dead gap
              between this row's right-aligned group and the real edge of
              the screen. This row has nothing that needs centering, so it
              spans the full width the sidebar offset already leaves it. */}
          <div className="flex h-16 items-center gap-3 px-4 sm:px-6 lg:px-8">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              className="inline-flex shrink-0 items-center justify-center rounded-lg p-2 text-[rgb(var(--ink))] lg:hidden"
              aria-label="Open menu"
            >
              <Menu className="h-6 w-6" aria-hidden="true" />
            </button>

            <div className="flex min-w-0 flex-1 items-center justify-end gap-3">
              <SearchBar className="w-full max-w-[10rem] sm:max-w-xs" />
              <ThemeToggle />
              <Link href="/get-started" className="btn-primary shrink-0">
                Get Started
              </Link>
            </div>
          </div>
        </header>

        {children}
      </div>
    </>
  );
}
