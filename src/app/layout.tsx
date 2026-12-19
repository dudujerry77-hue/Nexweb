import type { Metadata } from 'next';
import './globals.css';
import { Nav } from '@/components/Nav';
import { Footer } from '@/components/Footer';
import { ThemeScript } from '@/components/ThemeScript';
import { NEXWEB_SITE_URL } from '@/lib/site';

export const metadata: Metadata = {
  metadataBase: new URL(NEXWEB_SITE_URL),
  title: {
    default: 'Dasenter: get your own shop website in minutes',
    template: '%s — Dasenter',
  },
  description:
    'Create your online shop in minutes. Pick a design, add your products, and take orders on WhatsApp or get paid online. No coding needed.',
  openGraph: {
    type: 'website',
    siteName: 'Dasenter',
    images: [{ url: '/share-preview/home-card.jpg', width: 1200, height: 630, alt: 'Dasenter: create your online shop' }],
  },
  twitter: { card: 'summary_large_image', images: ['/share-preview/home-card.jpg'] },
};

// Site-wide structured data. Only real, public facts: no ratings, review counts or user numbers.
const SITE_JSON_LD = [
  { '@context': 'https://schema.org', '@type': 'Organization', name: 'Dasenter', url: NEXWEB_SITE_URL, logo: `${NEXWEB_SITE_URL}/brand/dasenter-logo-dark.png` },
  {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: 'Dasenter',
    url: NEXWEB_SITE_URL,
    applicationCategory: 'BusinessApplication',
    operatingSystem: 'Web',
    description:
      'Dasenter is a software platform for managing multiple online stores and apps from one dashboard store connections, orders, products, inventory, customers, notifications, and analytics.',
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
  },
];

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <ThemeScript />
        {SITE_JSON_LD.map((entry) => (
          <script key={entry['@type']} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(entry) }} />
        ))}
      </head>
      <body className="min-h-screen font-sans antialiased">
        <Nav>
          <main>{children}</main>
          <Footer />
        </Nav>
      </body>
    </html>
  );
}
