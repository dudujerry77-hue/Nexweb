import Link from 'next/link';
import { Logo } from '@/components/Logo';
import { features } from '@/content/features';

// developer-install (DIC) is deliberately excluded — its redemption side
// is real, but it isn't reachable by customers through the product yet,
// so nothing site-wide (including this footer) links to or lists it.
const NOT_LISTED = new Set(['developer-install']);
const CORE = features.filter((f) => f.category === 'Core' && !NOT_LISTED.has(f.slug));
const SHOP = features.filter((f) => f.category === 'Shop');
const CONNECTIVITY = features.filter((f) => f.category === 'Connectivity' && !NOT_LISTED.has(f.slug));
const OPERATIONS = features.filter((f) => f.category === 'Operations' && !NOT_LISTED.has(f.slug));

function LinkColumn({ title, items, twoUp }: { title: string; items: { slug: string; title: string }[]; twoUp?: boolean }) {
  return (
    <div>
      <p className="text-xs font-semibold uppercase tracking-wide text-[rgb(var(--ink)_/_50%)]">{title}</p>
      {/* Connectivity alone has roughly double Core's/Operations' item
          count (every real connector lives here) — laid out in one long
          column it towered over the other two; 2 columns keeps it the
          same width but roughly the same height as its neighbors. */}
      <ul className={twoUp ? 'mt-3 grid grid-cols-2 gap-x-4 gap-y-2.5' : 'mt-3 space-y-2.5'}>
        {items.map((item) => (
          <li key={item.slug}>
            <Link href={`/learn-more/${item.slug}`} className="text-sm text-[rgb(var(--ink)_/_70%)] hover:text-accent-700">
              {item.title}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function Footer() {
  return (
    <footer className="mt-24 border-t border-[rgb(var(--border))] bg-[rgb(var(--bg-raised))]">
      <div className="container-page grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-7">
        <div className="lg:col-span-2">
          <Link href="/" className="inline-flex items-center">
            <Logo />
          </Link>
          <p className="mt-3 max-w-sm text-sm leading-relaxed text-[rgb(var(--ink)_/_60%)]">
            One control center for your connected websites and stores. DasWeb is the public site that explains what Dasenter does,
            how it works, and how to connect to it the product itself lives at your Dasenter dashboard.
          </p>
        </div>
        <LinkColumn title="Core" items={CORE} />
        <LinkColumn title="Shop & payments" items={SHOP} />
        {/* Twice the item count of Core/Operations (every real connector
            lives here), so it gets 2 of the 7 columns, not 1 — enough
            room for its own 2-up sub-grid without a long word like
            "WooCommerce" colliding with the column next to it. */}
        <div className="lg:col-span-2">
          <LinkColumn title="Connectivity" items={CONNECTIVITY} twoUp />
        </div>
        <LinkColumn title="Operations" items={OPERATIONS} />
      </div>
      <div className="border-t border-[rgb(var(--border))]">
        <div className="container-page flex flex-col items-center justify-between gap-3 py-6 text-xs text-[rgb(var(--ink)_/_50%)] sm:flex-row">
          <p>© {new Date().getFullYear()} Dasenter. This site describes real, implemented functionality planned features are labeled Coming Soon.</p>
          <div className="flex gap-5">
            <Link href="/checker" className="hover:text-accent-700">
              Checker
            </Link>
            <Link href="/files" className="hover:text-accent-700">
              Files
            </Link>
            <Link href="/learn-more/security" className="hover:text-accent-700">
              Security
            </Link>
            <Link href="/get-started" className="hover:text-accent-700">
              Get Started
            </Link>
            <Link href="/stores" className="hover:text-accent-700">
              Browse shops
            </Link>
            <Link href="/privacy" className="hover:text-accent-700">
              Privacy Policy
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
