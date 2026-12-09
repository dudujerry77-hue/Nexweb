'use client';

import { FormEvent, useState } from 'react';
import Link from 'next/link';

export type ShopResult = { name: string; logoUrl: string | null; description: string; url: string };

function ShopCard({ shop }: { shop: ShopResult }) {
  return (
    <li className="card p-4">
      <a href={shop.url} className="flex items-center gap-3 font-semibold text-accent-700 hover:underline dark:text-accent-400">
        {shop.logoUrl
          ? <img src={shop.logoUrl} alt="" className="h-12 w-12 rounded-full object-cover" />
          : <span aria-hidden="true" className="grid h-12 w-12 place-items-center rounded-full bg-accent-50 text-accent-700">{shop.name.slice(0, 1).toUpperCase()}</span>}
        {shop.name}
      </a>
      {shop.description && <p className="mt-3 text-sm text-[rgb(var(--ink)_/_60%)]">{shop.description}</p>}
    </li>
  );
}

export function ShopSearch({ appUrl, initialShops, page, totalPages, totalShops, unavailable }: {
  appUrl: string;
  initialShops: ShopResult[];
  page: number;
  totalPages: number;
  totalShops: number;
  unavailable: boolean;
}) {
  const [query, setQuery] = useState('');
  const [shops, setShops] = useState<ShopResult[]>([]);
  const [message, setMessage] = useState('Search for a shop by name.');
  const [loading, setLoading] = useState(false);
  const [searched, setSearched] = useState(false);

  async function search(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const value = query.trim();
    setSearched(true);
    if (value.length < 2) { setShops([]); setMessage('Enter at least two characters.'); return; }
    setLoading(true);
    try {
      const response = await fetch(`${appUrl}/api/public/stores/search?q=${encodeURIComponent(value)}`, { cache: 'no-store' });
      const body = await response.json();
      if (!response.ok) throw new Error(body.error?.message || 'Search could not be completed.');
      const results = (body.data?.shops ?? []) as ShopResult[];
      setShops(results);
      setMessage(results.length ? `${results.length} shop${results.length === 1 ? '' : 's'} found.` : 'No shops found.');
    } catch (error) {
      setShops([]);
      setMessage(error instanceof Error ? error.message : 'Search could not be completed.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="container-page py-12 sm:py-16">
      <div className="mx-auto max-w-4xl">
        <h1 className="text-3xl font-bold tracking-tight text-[rgb(var(--ink))] sm:text-4xl">Find a shop</h1>
        <p className="mt-2 text-[rgb(var(--ink)_/_60%)]">Search public Dasenter shops by name.</p>
        <form onSubmit={search} className="mt-6 flex gap-2">
          <label className="sr-only" htmlFor="shop-search">Store name</label>
          <input id="shop-search" type="search" maxLength={80} value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search store name" className="min-w-0 flex-1 rounded-xl border border-[rgb(var(--border))] bg-[rgb(var(--bg-raised))] px-4 py-3 text-[rgb(var(--ink))]" />
          <button type="submit" disabled={loading} className="btn-primary disabled:opacity-60">{loading ? 'Searching…' : 'Search'}</button>
        </form>
        {searched && (
          <>
            <p role="status" aria-live="polite" className="mt-4 text-sm text-[rgb(var(--ink)_/_60%)]">{message}</p>
            <ul className="mt-5 grid gap-3 sm:grid-cols-2">{shops.map((shop) => <ShopCard key={shop.url} shop={shop} />)}</ul>
          </>
        )}

        <section aria-labelledby="browse-shops-heading" className="mt-10">
          <h2 id="browse-shops-heading" className="text-2xl font-bold tracking-tight text-[rgb(var(--ink))]">Browse shops</h2>
          {unavailable
            ? <p className="mt-1 text-sm text-[rgb(var(--ink)_/_60%)]">The shop list can&apos;t be loaded right now. Please try again shortly.</p>
            : <p className="mt-1 text-sm text-[rgb(var(--ink)_/_60%)]">{totalShops} published shop{totalShops === 1 ? '' : 's'} available.</p>}
          {initialShops.length
            ? <ul className="mt-5 grid gap-3 sm:grid-cols-2">{initialShops.map((shop) => <ShopCard key={shop.url} shop={shop} />)}</ul>
            : !unavailable && <p className="mt-5 text-sm text-[rgb(var(--ink)_/_60%)]">No shops are listed yet.</p>}
          {totalPages > 1 && (
            <nav aria-label="Shop list pages" className="mt-6 flex flex-wrap items-center justify-center gap-2">
              {page > 1 && <Link rel="prev" href={`/stores${page === 2 ? '' : `?page=${page - 1}`}`} className="btn-secondary px-3 py-2">Previous</Link>}
              <span className="px-2 text-sm text-[rgb(var(--ink)_/_60%)]">Page {page} of {totalPages}</span>
              {page < totalPages && <Link rel="next" href={`/stores?page=${page + 1}`} className="btn-secondary px-3 py-2">Next</Link>}
            </nav>
          )}
        </section>
      </div>
    </div>
  );
}
