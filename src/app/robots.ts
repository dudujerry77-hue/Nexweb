import type { MetadataRoute } from 'next';
import { NEXWEB_SITE_URL } from '@/lib/site';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: '*', allow: '/' },
    // sitemap-shops.xml lists every public shop; the Dasenter app generates it and next.config.js proxies it here.
    sitemap: [new URL('/sitemap.xml', NEXWEB_SITE_URL).toString(), new URL('/sitemap-shops.xml', NEXWEB_SITE_URL).toString()],
  };
}
