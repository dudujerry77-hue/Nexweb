import type { Metadata } from 'next';
import './globals.css';
import { Nav } from '@/components/Nav';
import { Footer } from '@/components/Footer';
import { ThemeScript } from '@/components/ThemeScript';
import { NEXWEB_SITE_URL } from '@/lib/site';

export const metadata: Metadata = {
  metadataBase: new URL(NEXWEB_SITE_URL),
  title: {
    default: 'Dasenter — One control center for your connected websites and stores',
    template: '%s — Dasenter',
  },
  description:
    'Dasenter centralizes stores, products, orders, integrations, and monitoring for every website you run one control center instead of one dashboard per site.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <ThemeScript />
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
