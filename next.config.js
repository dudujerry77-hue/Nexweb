const { appRedirects, appRewrites } = require('./domainRoutes');

// The Dasenter dashboard's "Learn more about this check" links point at these
// /learn-more/<name> pages; each one now lands on its section of /checker.
const OLD_CHECK_LINKS = {
  'credential-check': 'credential',
  'ssrf-safe': 'ssrf-safe',
  'availability-check': 'availability',
  'responds-check': 'responds',
  'valid-check': 'valid',
  'domain-verified': 'domain-verified',
  'store-id-verified': 'store-id-verified',
  'order-forwarding': 'order-forwarding',
  'verify-connection': 'credential',
};

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  async redirects() {
    return [
      ...Object.entries(OLD_CHECK_LINKS).map(([slug, anchor]) => ({
        source: `/learn-more/${slug}`,
        destination: `/checker#${anchor}`,
        permanent: false,
      })),
      ...appRedirects(),
    ];
  },
  async rewrites() {
    return appRewrites();
  },
  async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'X-Frame-Options', value: 'DENY' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
        ],
      },
    ];
  },
};

module.exports = nextConfig;
