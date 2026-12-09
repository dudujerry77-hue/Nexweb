import type { Metadata } from 'next';
import { NEXWEB_SITE_URL } from '@/lib/site';

const TITLE = 'Privacy Policy | Dasenter';
const DESCRIPTION = 'Learn how Dasenter collects, uses, shares, and protects information.';

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: `${NEXWEB_SITE_URL}/privacy` },
  openGraph: { title: TITLE, description: DESCRIPTION, url: `${NEXWEB_SITE_URL}/privacy`, siteName: 'Dasenter' },
  twitter: { card: 'summary', title: TITLE, description: DESCRIPTION },
};

const MAIL = 'help@dasenter.com';

function Mail() {
  return <a className="font-medium text-accent-700 underline underline-offset-4 dark:text-accent-400" href={`mailto:${MAIL}`}>{MAIL}</a>;
}

function Block({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="space-y-3">
      <h2 className="text-xl font-semibold text-[rgb(var(--ink))]">{title}</h2>
      {children}
    </section>
  );
}

const TEXT = 'leading-7 text-[rgb(var(--ink)_/_65%)]';
const LIST = `list-disc space-y-2 pl-6 ${TEXT}`;

export default function PrivacyPolicyPage() {
  return (
    <div className="container-page py-12 sm:py-16">
      <article className="mx-auto max-w-3xl space-y-8">
        <header className="space-y-3">
          <h1 className="text-3xl font-bold tracking-tight text-[rgb(var(--ink))] sm:text-4xl">Privacy Policy</h1>
          <p className="text-sm text-[rgb(var(--ink)_/_50%)]">Last updated: November 25, 2026</p>
          <p className={TEXT}>
            This policy explains how Dasenter collects and uses information when you use our website, dashboard, and store services.
          </p>
        </header>

        <Block title="Who we are">
          <p className={TEXT}>
            Dasenter provides tools for merchants to manage connected stores, products, customers, and orders. For privacy questions or requests, contact us at <Mail />.
          </p>
        </Block>

        <Block title="Information we collect">
          <ul className={LIST}>
            <li>Account details, including your name and email address.</li>
            <li>Store and shop details that you provide, such as store settings, public shop information, and connection settings.</li>
            <li>Customer and order information that merchants enter or send to Dasenter through connected stores.</li>
            <li>WhatsApp phone numbers used to verify that a shop owner controls the shop’s contact number.</li>
            <li>Basic usage and device data, such as pages and features used, request and error information, browser details, and device or network information needed to operate and secure the service.</li>
          </ul>
        </Block>

        <Block title="How we use information">
          <p className={TEXT}>We use information to:</p>
          <ul className={LIST}>
            <li>Run, maintain, and improve Dasenter and its store-management features.</li>
            <li>Verify shop owners by sending a confirmation code to the WhatsApp number they provide.</li>
            <li>Protect accounts and the service, including security monitoring and fraud prevention.</li>
            <li>Respond to support requests and communicate about the service.</li>
          </ul>
        </Block>

        <Block title="Service providers">
          <p className={TEXT}>
            We share information with service providers that process it for us to operate Dasenter: Cloudflare for hosting, Supabase for database services, Resend for email, and Meta for WhatsApp messaging. We do not sell personal information.
          </p>
        </Block>

        <Block title="Retention and deletion">
          <p className={TEXT}>
            We keep information for as long as needed to provide the service, maintain its security, and meet our operational requirements. You can ask us to delete your personal data by emailing <Mail />. We may retain information where needed for security, legal obligations, or resolving disputes.
          </p>
        </Block>

        <Block title="Your choices and rights">
          <p className={TEXT}>
            Depending on where you live, you may have the right to request access to, correction of, or deletion of your personal information, or to object to or restrict certain processing. Contact us at <Mail /> and tell us what you need. We may ask for information to confirm that the request is yours.
          </p>
        </Block>

        <footer className="border-t border-[rgb(var(--border))] pt-5 text-sm text-[rgb(var(--ink)_/_60%)]">
          Questions or privacy requests: <Mail />.
        </footer>
      </article>
    </div>
  );
}
