import type { MetadataRoute } from 'next';
import { features, CONNECTOR_SLUGS } from '@/content/features';
import { NEXWEB_SITE_URL } from '@/lib/site';

const BASE_URL = NEXWEB_SITE_URL;

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = ['', '/get-started', '/learn-more', '/connect', '/checker', '/files', '/stores', '/privacy'].map((path) => ({
    url: `${BASE_URL}${path}`,
    lastModified: new Date(),
  }));

  // developer-install (DIC) excluded — its redemption side is real, but
  // it isn't reachable by customers through the product yet, so it's kept
  // out of every customer-facing/crawlable surface, including this one.
  const featureRoutes = features
    .filter((f) => f.slug !== 'developer-install')
    .map((f) => ({
      url: `${BASE_URL}/learn-more/${f.slug}`,
      lastModified: new Date(),
    }));

  // Each connection method has its own tutorial page (/connect/<slug> — separate
  // pages, not anchors on one shared page).
  const connectRoutes = CONNECTOR_SLUGS.map((slug) => ({
    url: `${BASE_URL}/connect/${slug}`,
    lastModified: new Date(),
  }));

  return [...staticRoutes, ...featureRoutes, ...connectRoutes];
}
