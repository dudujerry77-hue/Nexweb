import type { Metadata } from 'next';
import { DASENTER_APP_URL, NEXWEB_SITE_URL } from '@/lib/site';
import { ShopSearch, type ShopResult } from './ShopSearch';

const TITLE = 'Find a shop | Dasenter';
const DESCRIPTION = 'Search public Dasenter shops or browse published shops by name.';

type DirectoryPage = { shops: ShopResult[]; page: number; totalPages: number; totalShops: number };

function pageNumber(value: string | string[] | undefined): number {
  const parsed = Number(Array.isArray(value) ? value[0] : value);
  return Number.isSafeInteger(parsed) && parsed > 0 ? parsed : 1;
}

export function generateMetadata({ searchParams }: { searchParams?: { page?: string | string[] } }): Metadata {
  const page = pageNumber(searchParams?.page);
  const canonical = `${NEXWEB_SITE_URL}/stores${page > 1 ? `?page=${page}` : ''}`;
  return {
    title: { absolute: TITLE },
    description: DESCRIPTION,
    alternates: { canonical },
    openGraph: { title: TITLE, description: DESCRIPTION, url: canonical, siteName: 'Dasenter' },
    twitter: { card: 'summary', title: TITLE, description: DESCRIPTION },
  };
}

/** One page of the public shop directory, from the Dasenter app's public API. Null when it can't be reached. */
async function loadDirectory(page: number): Promise<DirectoryPage | null> {
  try {
    const response = await fetch(`${DASENTER_APP_URL}/api/public/stores?page=${page}`, { next: { revalidate: 60 } });
    if (!response.ok) return null;
    const body = (await response.json()) as { data?: DirectoryPage };
    return body.data ?? null;
  } catch {
    return null;
  }
}

export default async function StoresPage({ searchParams }: { searchParams?: { page?: string | string[] } }) {
  const page = pageNumber(searchParams?.page);
  const directory = await loadDirectory(page);
  return (
    <ShopSearch
      appUrl={DASENTER_APP_URL}
      initialShops={directory?.shops ?? []}
      page={page}
      totalPages={directory?.totalPages ?? 1}
      totalShops={directory?.totalShops ?? 0}
      unavailable={!directory}
    />
  );
}
