// dasenter.com is this site; the store-owner app is app.dasenter.com and the developer app dev.dasenter.com.
// Until the split, the owner app also answered on dasenter.com, so links to dasenter.com/login, /checkout/…,
// /sdk/… and /api/… exist in emails, bookmarks and other people's websites. These rules keep them working.

const APP_URL = (process.env.NEXT_PUBLIC_DASENTER_APP_URL || 'https://app.dasenter.com').replace(/\/+$/, '');
const DEV_URL = (process.env.NEXT_PUBLIC_DASENTER_DEV_URL || 'https://dev.dasenter.com').replace(/\/+$/, '');

/** Top-level paths that belong to the owner app. 308 keeps the method and body (e.g. an SDK POST). */
const APP_PATHS = [
  'dashboard', 'login', 'register', 'forgot-password', 'verify-email', 'checkout', 'sdk', 'receipt',
  'invite', 'join', 'worker', 'shop', 'shop-preview', 'nexora-admin',
];

// /api/health and /api/dasent/users* are proxied (see appRewrites), not redirected: Dasent (internal monitoring)
// calls them on dasenter.com and does not follow redirects. Everything else under /api/ redirects to the app.

function appRedirects() {
  return [
    // The public pages that used to live in the owner app now live here under their Nexweb names.
    { source: '/features', destination: '/learn-more', permanent: true },
    { source: '/features/customers', destination: '/learn-more', permanent: true },
    { source: '/features/:slug', destination: '/learn-more/:slug', permanent: true },
    { source: '/connectors', destination: '/connect', permanent: true },
    { source: '/connectors/:slug', destination: '/connect/:slug', permanent: true },
    { source: '/help/connect-store', destination: '/connect', permanent: true },
    ...APP_PATHS.flatMap((path) => [
      { source: `/${path}`, destination: `${APP_URL}/${path}`, permanent: true },
      { source: `/${path}/:rest*`, destination: `${APP_URL}/${path}/:rest*`, permanent: true },
    ]),
    { source: '/developer', destination: `${DEV_URL}/dashboard/stores`, permanent: true },
    { source: '/developer/:rest*', destination: `${DEV_URL}/:rest*`, permanent: true },
    { source: '/api/:rest((?!health$|dasent/users(?:/|$)).*)', destination: `${APP_URL}/api/:rest`, permanent: true },
  ];
}

function appRewrites() {
  return [
    { source: '/api/health', destination: `${APP_URL}/api/health` },
    { source: '/api/dasent/users', destination: `${APP_URL}/api/dasent/users` },
    { source: '/api/dasent/users/:rest*', destination: `${APP_URL}/api/dasent/users/:rest*` },
    // Every public shop, generated from the database by the app; advertised in this site's robots.txt.
    { source: '/sitemap-shops.xml', destination: `${APP_URL}/sitemap-shops.xml` },
  ];
}

module.exports = { APP_URL, DEV_URL, APP_PATHS, appRedirects, appRewrites };
