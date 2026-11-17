import type { MetadataRoute } from 'next';
import { NEXWEB_SITE_URL } from '@/lib/site';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: '*', allow: '/' },
    sitemap: new URL('/sitemap.xml', NEXWEB_SITE_URL).toString(),
  };
}
