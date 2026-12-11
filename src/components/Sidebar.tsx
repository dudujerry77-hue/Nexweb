'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { X, ArrowUpRight, ChevronRight } from 'lucide-react';
import { DASENTER_APP_URL } from '@/lib/site';
import { CONNECTOR_SLUGS, CONNECTOR_TYPES, features, getFeature } from '@/content/features';

/**
 * Every page of the site, as one tree. A node with `href` is a page; a
 * node with `children` is a group that expands to show the pages under it
 * (a node can be both, e.g. Connections is its own page and the parent of
 * every connector type). Connector entries link to the connector's
 * description page first — that page ends with its own "How to connect"
 * button, which leads on to the step-by-step guide.
 */
type NavNode = { id: string; label: string; href?: string; children?: NavNode[] };

const CATEGORIES = ['Core', 'Connectivity', 'Operations', 'Trust'] as const;

const featureNode = (slug: string, label?: string): NavNode => {
  const feature = getFeature(slug);
  return { id: `feature-${slug}`, label: label ?? feature?.title ?? slug, href: `/learn-more/${slug}` };
};

const shortConnectorTitle = (slug: string) =>
  (getFeature(slug)?.title ?? slug).replace('The Dasenter ', '').replace('Dasenter ', '');

const NAV_TREE: NavNode[] = [
  { id: 'home', label: 'Home', href: '/' },
  { id: 'get-started', label: 'Get Started', href: '/get-started' },
  {
    id: 'learn-more',
    label: 'Learn More',
    href: '/learn-more',
    children: CATEGORIES.map((category) => ({
      id: `category-${category}`,
      label: category,
      // Connector features live under Connections below, not repeated here.
      children: features
        .filter((f) => f.category === category && !(CONNECTOR_SLUGS as readonly string[]).includes(f.slug))
        .map((f) => featureNode(f.slug)),
    })).filter((group) => group.children.length > 0),
  },
  {
    id: 'connections',
    label: 'Connections',
    href: '/connect',
    children: CONNECTOR_TYPES.map((connector) =>
      connector.children
        ? {
            id: `connector-${connector.id}`,
            label: connector.label,
            children: connector.children.map((slug) => featureNode(slug, shortConnectorTitle(slug))),
          }
        : featureNode(connector.slug, connector.label),
    ),
  },
  { id: 'pricing', label: 'Pricing', href: '/#pricing' },
  { id: 'stores', label: 'Find a shop', href: '/stores' },
  {
    id: 'developer-tools',
    label: 'Developer tools',
    children: [
      { id: 'checker', label: 'Checker', href: '/checker' },
      { id: 'files', label: 'Files', href: '/files' },
    ],
  },
  { id: 'privacy', label: 'Privacy Policy', href: '/privacy' },
];

function pathOf(href: string) {
  return href.split('#')[0] || '/';
}

function isActive(node: NavNode, pathname: string) {
  if (!node.href || node.href.includes('#')) return false;
  if (pathOf(node.href) === pathname) return true;
  // A connector's /connect/<slug> guide is reached from its /learn-more/<slug>
  // description page, so it highlights the same sidebar entry.
  const slug = node.href.startsWith('/learn-more/') ? node.href.slice('/learn-more/'.length) : null;
  return slug !== null && (CONNECTOR_SLUGS as readonly string[]).includes(slug) && pathname === `/connect/${slug}`;
}

function containsActive(node: NavNode, pathname: string): boolean {
  return !!node.children?.some((child) => isActive(child, pathname) || containsActive(child, pathname));
}

const rowBase =
  'flex min-w-0 flex-1 items-center rounded-lg px-3 py-2 text-sm transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-500';
const rowIdle = 'text-[rgb(var(--ink)_/_75%)] hover:bg-[rgb(var(--ink)_/_5%)] hover:text-[rgb(var(--ink))]';
const rowActive = 'bg-[rgb(var(--ink)_/_8%)] font-semibold text-[rgb(var(--ink))]';

function NavItem({ node, depth, pathname, onNavigate }: { node: NavNode; depth: number; pathname: string; onNavigate: () => void }) {
  const active = isActive(node, pathname);
  const hasActiveChild = containsActive(node, pathname);
  const [open, setOpen] = useState(hasActiveChild || (active && !!node.children));

  // Opening a page deep in the tree (e.g. from search) expands its parents.
  useEffect(() => {
    if (hasActiveChild || (active && node.children)) setOpen(true);
  }, [hasActiveChild, active, node.children]);

  const weight = depth === 0 ? 'font-medium' : '';
  const label = <span className="truncate">{node.label}</span>;

  const row = node.href ? (
    <Link
      href={node.href}
      onClick={onNavigate}
      aria-current={active ? 'page' : undefined}
      className={`${rowBase} ${weight} ${active ? rowActive : rowIdle}`}
    >
      {label}
    </Link>
  ) : (
    <button
      type="button"
      onClick={() => setOpen((o) => !o)}
      aria-expanded={open}
      className={`${rowBase} ${weight} text-left ${rowIdle}`}
    >
      {label}
    </button>
  );

  return (
    <li>
      <div className="flex items-center gap-0.5">
        {row}
        {node.children && (
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-label={`${open ? 'Collapse' : 'Expand'} ${node.label}`}
            className="shrink-0 rounded-lg p-2 text-[rgb(var(--ink)_/_55%)] transition hover:bg-[rgb(var(--ink)_/_5%)] hover:text-[rgb(var(--ink))] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-500"
          >
            <ChevronRight className={`h-4 w-4 transition-transform ${open ? 'rotate-90' : ''}`} aria-hidden="true" />
          </button>
        )}
      </div>
      {node.children && open && (
        <ul className="ml-4 mt-0.5 space-y-0.5 border-l border-[rgb(var(--border))] pl-2">
          {node.children.map((child) => (
            <NavItem key={child.id} node={child} depth={depth + 1} pathname={pathname} onNavigate={onNavigate} />
          ))}
        </ul>
      )}
    </li>
  );
}

/**
 * The site's real navigation lives here, not in the top bar — on a large
 * screen this stays permanently open at the left (see Nav's `lg:pl-64`
 * content offset); on a small screen it's an off-canvas drawer toggled by
 * the top bar's menu button, closing itself on any link click or backdrop
 * tap.
 */
export function Sidebar({ open, onClose }: { open: boolean; onClose: () => void }) {
  const pathname = usePathname() ?? '/';

  return (
    <aside
      className={`fixed inset-y-0 left-0 z-50 flex w-64 flex-col border-r border-[rgb(var(--border))] bg-[rgb(var(--bg))] transition-transform duration-200 lg:translate-x-0 ${
        open ? 'translate-x-0' : '-translate-x-full'
      }`}
    >
      <div className="flex h-16 shrink-0 items-center justify-between px-5">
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

      <nav aria-label="Site" className="flex-1 overflow-y-auto px-3 py-3">
        <ul className="space-y-0.5">
          {NAV_TREE.map((node) => (
            <NavItem key={node.id} node={node} depth={0} pathname={pathname} onNavigate={onClose} />
          ))}
        </ul>
      </nav>

      <div className="shrink-0 border-t border-[rgb(var(--border))] p-3">
        <a
          href={DASENTER_APP_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm font-medium text-[rgb(var(--ink)_/_80%)] transition hover:bg-[rgb(var(--ink)_/_5%)] hover:text-[rgb(var(--ink))]"
        >
          Open Dashboard <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
        </a>
      </div>
    </aside>
  );
}
