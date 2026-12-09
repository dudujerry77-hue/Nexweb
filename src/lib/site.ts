const configuredNexwebUrl = process.env.NEXWEB_SITE_URL?.replace(/\/+$/, '');
// A Vercel preview uses its own address; production is always the public domain (VERCEL_URL there is the
// per-deployment *.vercel.app address, which must never become the canonical/sitemap origin).
const vercelPreviewUrl = process.env.VERCEL_ENV === 'preview' && process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : null;

/** This site's own origin: https://dasenter.com. */
export const NEXWEB_SITE_URL = configuredNexwebUrl ?? vercelPreviewUrl ?? 'https://dasenter.com';

/** The store-owner app (dashboard, sign-in, API). NEXT_PUBLIC_ so client components get the same value. */
export const DASENTER_APP_URL = (process.env.NEXT_PUBLIC_DASENTER_APP_URL ?? 'https://app.dasenter.com').replace(/\/+$/, '');
