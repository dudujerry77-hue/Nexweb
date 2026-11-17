import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, ArrowUpRight, ShieldAlert, AlertTriangle, Check } from 'lucide-react';
import { Section, SectionHeading } from '@/components/Section';
import { FlowDiagram } from '@/components/FlowDiagram';
import { DASENTER_APP_URL } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Get Started',
  description: 'A step-by-step, beginner-friendly walkthrough for connecting your first store to Dasenter.',
};

type Step = {
  title: string;
  body: string;
  details?: string[];
  link?: { href: string; label: string };
};

const CONNECT_STEPS: Step[] = [
  {
    title: 'Create or sign in to your Dasenter account',
    body: 'Open the Dasenter dashboard and register your business as an organization, or log in if you already have an account. Registering gives you an Owner account with full control over your organization\'s stores, staff, and settings.',
  },
  {
    title: 'Create or select the store you want to connect',
    body: 'A store represents one website, app, or point of sale you run. Create one from the Stores page (give it a name and a type), or select an existing one from the store switcher at the top of the dashboard. Every step below happens for one store at a time.',
    link: { href: '/learn-more/stores', label: 'How store management works' },
  },
  {
    title: 'Open Dashboard, then Integrations',
    body: 'Every store manages its own connections from its own Integrations page. This is where you set up how your website or app will actually talk to Dasenter, and where you later manage each connection once it exists.',
    link: { href: '/learn-more/integrations', label: 'How integrations work' },
  },
  {
    title: 'Set up the Dasenter API',
    body: 'The Dasenter API is a REST API your own backend calls directly, server to server, to send orders and products into Dasenter, or to read back what is already stored there.',
    details: [
      'The generated API key belongs on your backend: store it in your server\'s own environment configuration or secrets store, not in a file your website ships to the browser.',
      'The API key is store-specific. It is bound to exactly one store and only ever works for that store\'s data.',
      'Keep the key on the backend/server. Only your own server-side code should ever hold or send it.',
      'Never expose an nx_live_ key in frontend JavaScript, a mobile app bundle, or any code a visitor\'s browser can read. Treat a key that reaches the browser as leaked, and rotate it immediately.',
    ],
    link: { href: '/learn-more/api', label: 'Full API reference' },
  },
  {
    title: 'Set up Dasenter Webhooks',
    body: 'Dasenter Webhooks let your backend send Dasenter events as they happen (a new order, an updated product, a stock change), and, in the other direction, let Dasenter send signed product updates out to a destination URL you configure.',
    details: [
      'Verification requires genuine authenticated traffic. Dasenter checks a cryptographic signature and timestamp on every webhook it receives, so only a request actually signed with your integration\'s real secret is ever accepted.',
      'Saving a signing secret does not, by itself, mean the integration is Connected. Generating and saving the secret only finishes setup; it does not prove anything has actually talked to Dasenter yet.',
      'Your backend still has to send the real request. Your connected application\'s backend must actually send Dasenter a genuine, correctly signed request or event before the integration can move from Pending to Connected.',
      'Protect the signing secret the same way as an API key. It is shown once, at creation, and belongs only in your backend\'s own secrets or environment configuration.',
    ],
    link: { href: '/learn-more/webhooks', label: 'Full Webhooks reference' },
  },
  {
    title: 'Set up the Dasenter JavaScript SDK',
    body: 'The JavaScript SDK is a small script you add directly to your website to report client-side signals back to Dasenter: page views, an optional visitor identity, and automatic error and crash monitoring that feeds Reports.',
    details: [
      'How it is added: copy the script tag, your store ID, a public key, and the API base URL from the SDK setup page, add the script tag to your website, and call Dasenter.init(...).',
      'What it is used for: automatic monitoring and reporting (page views, errors, crashes), never creating or changing orders, products, inventory, or customers.',
      'Public SDK values are different from private server credentials. The SDK\'s public key is deliberately low-privilege and safe to ship in a browser page, unlike an API key or a webhook secret.',
      'Never expose private API keys or webhook secrets through the SDK, or anywhere else in your frontend code; the SDK only ever needs its own public key.',
    ],
    link: { href: '/learn-more/javascript-sdk', label: 'Full JavaScript SDK reference' },
  },
  {
    title: 'Verify all three integrations',
    body: 'A store becomes fully Connected only once every required native integration, the Dasenter API, Dasenter Webhooks, and the Dasenter JavaScript SDK, has genuinely verified: each one has actually received a real, authenticated request or event from your website, not just been set up. Saving configuration for one of them, or even two of the three, is never the same as being Connected. Watch each integration move from Pending to Connected as real traffic actually reaches Dasenter.',
  },
  {
    title: 'Let Dasenter perform the initial product Pull',
    body: 'Once the integrations a store needs are genuinely connected, Dasenter automatically performs an initial product Pull for that store. You do not have to click anything to trigger it.',
    details: [
      'Existing products on your connected application can be synchronized into Dasenter this way.',
      'A product that already exists (matched by SKU) is updated in place, never duplicated.',
      'You should never need to fake or force a successful sync. If a Pull could not be verified, Dasenter reports that honestly instead of pretending it worked.',
      'This is real communication between Dasenter and your connected application\'s backend, the same signed request and response path used for Push.',
    ],
    link: { href: '/learn-more/product-sync', label: 'How Push and Pull work' },
  },
];

const NEXT_STEPS = [
  'Manage products: add them directly in Dasenter, or let your own backend keep sending them if it already owns the catalog.',
  'Push or Pull products whenever you want your connected website to actually reflect a change, or want Dasenter to catch up with what your website currently has.',
  'Receive and manage orders as your website\'s backend sends them, updating status as each one progresses.',
  'Monitor website and application errors automatically in Settings, Reports, once the JavaScript SDK is installed.',
  'Configure notifications, order reminders, and review your organization\'s staff and audit log in Settings.',
];

export default function GetStartedPage() {
  return (
    <>
      <Section className="pb-10 pt-16">
        <SectionHeading
          eyebrow="Get Started"
          title="Connect Dasenter: step by step"
          body="A step-by-step walkthrough for connecting your first store to Dasenter, no development background required to follow along. If you're the developer wiring up the connection itself, the API, Webhooks, and JavaScript SDK pages linked below have the full technical detail."
        />

        <div className="mt-8 flex items-start gap-3 rounded-2xl border border-red-200 bg-red-50 p-5 dark:border-red-500/30 dark:bg-red-500/10">
          <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0 text-red-700 dark:text-red-400" aria-hidden="true" />
          <div>
            <p className="text-sm font-bold text-red-900 dark:text-red-300">Before you start: keep private credentials private</p>
            <p className="mt-1.5 text-sm leading-relaxed text-red-900/80 dark:text-red-300/80">
              Never put a private Dasenter API key (<code className="rounded bg-[rgb(var(--ink)_/_8%)] px-1">nx_live_...</code>) or a
              webhook signing secret in frontend or public JavaScript, a mobile app bundle, or any code a visitor&apos;s
              browser can read. The JavaScript SDK&apos;s public key is a different, deliberately low-privilege
              credential built to be safe in a browser; it is not a substitute for keeping the other two private. Keep
              any <code className="rounded bg-[rgb(var(--ink)_/_8%)] px-1">.env</code> file that holds real secrets out of version
              control entirely; it should never be committed to GitHub or any other repository.
            </p>
          </div>
        </div>

      </Section>

      <Section className="pt-0">
        <ol className="space-y-6">
          {CONNECT_STEPS.map((step, i) => (
            <li key={step.title} className="card flex gap-5 p-6">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-ink-950 text-sm font-bold text-white">
                {i + 1}
              </span>
              <div>
                <h3 className="text-base font-bold text-[rgb(var(--ink))]">{step.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[rgb(var(--ink)_/_65%)]">{step.body}</p>
                {step.details && (
                  <ul className="mt-3 space-y-1.5">
                    {step.details.map((detail, j) => (
                      <li key={j} className="flex items-start gap-2 text-sm leading-relaxed text-[rgb(var(--ink)_/_65%)]">
                        <Check className="mt-1 h-3.5 w-3.5 shrink-0 text-accent-600" aria-hidden="true" />
                        {detail}
                      </li>
                    ))}
                  </ul>
                )}
                {step.link && (
                  <Link href={step.link.href} className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-accent-700 hover:text-accent-800">
                    {step.link.label} <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                )}
              </div>
            </li>
          ))}
        </ol>
      </Section>

      <Section className="bg-[rgb(var(--bg-raised))]">
        <SectionHeading
          eyebrow="Two directions, three connections"
          title="The API, Webhooks, and the SDK don't do the same thing"
          body="Each of the three real ways to connect a website moves data in a different direction, for a different purpose. Mixing them up is the most common source of confusion, so here is what each one actually looks like."
        />
        <div className="mt-10 grid gap-6 xl:grid-cols-3">
          <FlowDiagram
            caption="Sending data to Dasenter: the API"
            steps={[
              { label: 'Website / App' },
              { label: 'Backend', detail: 'Holds the API key' },
              { label: 'Dasenter API', detail: 'Store-scoped, key-authenticated' },
            ]}
          />
          <FlowDiagram
            caption="Dasenter sending data to you: Webhooks"
            steps={[
              { label: 'Dasenter' },
              { label: 'Webhooks', detail: 'Signed request to your configured URL' },
              { label: 'Website / App backend', detail: 'Verifies the signature, applies the update' },
            ]}
          />
          <FlowDiagram
            caption="Monitoring your website: the JavaScript SDK"
            steps={[
              { label: 'Website' },
              { label: 'Dasenter JavaScript SDK', detail: 'Public key, safe in the browser' },
              { label: 'Monitoring / Reports' },
            ]}
          />
        </div>
        <p className="mx-auto mt-8 max-w-3xl text-sm leading-relaxed text-[rgb(var(--ink)_/_65%)]">
          The API is your backend actively calling Dasenter, on its own schedule, with a request and response. Webhooks
          are events delivered as they happen, in either direction, each one cryptographically signed rather than
          simply key-authenticated: your backend can send Dasenter a signed event the same way Dasenter sends one back for
          outbound product Push. The JavaScript SDK is a different credential entirely, a public key meant to run
          safely in a browser, used only for monitoring, never for writing orders or products.
        </p>
      </Section>

      <Section id="troubleshooting">
        <SectionHeading
          eyebrow="Troubleshooting"
          title="Why is my integration still Pending?"
          body="Pending almost always means one specific thing: Dasenter has not yet seen a real, authenticated request from your website. These are the most common reasons, roughly in the order worth checking them."
        />
        <div className="mt-8 rounded-2xl border border-[rgb(var(--border))] bg-[rgb(var(--bg))] p-6">
          <div className="flex items-center gap-2 text-[rgb(var(--ink))]">
            <AlertTriangle className="h-4 w-4 text-accent-600" aria-hidden="true" />
            <h3 className="text-sm font-bold uppercase tracking-wide">Things worth checking</h3>
          </div>
          <ul className="mt-4 space-y-3">
            {[
              'The backend process actually has to be running. A key or secret sitting in a file that is never read does nothing.',
              'Environment variables are read once, when the backend starts. If you add or change something in your .env file, restart the backend process so it picks up the new value.',
              'Make sure the API key belongs to the correct Dasenter store. A key generated for one store will not verify a different store\'s integration.',
              'Do not reuse credentials from another store. Each API key and webhook secret is generated for exactly one integration.',
              'Webhook configuration and webhook verification are separate things. Saving a signing secret only finishes setup; it does not automatically verify the connection.',
              'Check that your backend is sending its request to the correct Dasenter API base (the right host and port, especially in local development).',
              'Check that the Store ID and the API key you are using actually belong together; a mismatched pair is rejected.',
              'Never expose credentials in frontend code, including to check that they work. Confirm success from your backend\'s own logs instead.',
              'Avoid rotating credentials repeatedly without first checking which credentials the running backend process is actually using. A stale or wrongly loaded value is a common cause, and rotating again will not fix that on its own.',
            ].map((point, i) => (
              <li key={i} className="flex items-start gap-3 text-sm leading-relaxed text-[rgb(var(--ink)_/_70%)]">
                <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-accent-500" aria-hidden="true" />
                {point}
              </li>
            ))}
          </ul>
        </div>
      </Section>

      <Section className="bg-[rgb(var(--bg-raised))]">
        <SectionHeading
          eyebrow="Local development"
          title="Local development versus production"
          body="During local development, Dasenter and a connected application typically run as separate local processes on your own machine."
        />
        <div className="mt-8 grid gap-8 lg:grid-cols-2 lg:items-start">
          <div className="rounded-2xl border border-[rgb(var(--border))] bg-[rgb(var(--bg))] p-6">
            <p className="text-xs font-semibold uppercase tracking-wide text-[rgb(var(--ink)_/_50%)]">A real local setup</p>
            <ul className="mt-4 space-y-2 text-sm text-[rgb(var(--ink)_/_70%)]">
              <li>
                <span className="font-semibold text-[rgb(var(--ink))]">Dasenter</span>: <code className="text-accent-700">http://localhost:3001</code>
              </li>
              <li>
                <span className="font-semibold text-[rgb(var(--ink))]">Example connected app frontend</span>:{' '}
                <code className="text-accent-700">http://127.0.0.1:5500</code>
              </li>
              <li>
                <span className="font-semibold text-[rgb(var(--ink))]">Example connected app backend</span>:{' '}
                <code className="text-accent-700">http://127.0.0.1:4000</code>
              </li>
            </ul>
          </div>
          <div className="prose-body text-sm leading-relaxed text-[rgb(var(--ink)_/_70%)]">
            <p>
              For any of this to work locally, the backend process actually has to be running; an API call or webhook
              has nowhere to arrive if nothing is listening on that address. If you change a value in that backend&apos;s
              .env file, restart the backend process so it picks up the new value, since environment variables are
              only read once, when a process starts.
            </p>
            <p className="mt-3">
              This is a local development detail, not a requirement for production. In production, your website and
              its backend are hosted the normal way you already host anything, a server, a platform, or a container,
              each with its own real address instead of localhost. Nobody needs to manually run a terminal command to
              keep a live integration working.
            </p>
          </div>
        </div>
      </Section>

      <Section>
        <div className="card grid gap-8 p-8 lg:grid-cols-2 lg:items-center">
          <div>
            <span className="eyebrow">Once you're connected</span>
            <h2 className="mt-4 text-xl font-bold text-[rgb(var(--ink))]">What happens after your store is Connected</h2>
            <ul className="mt-5 space-y-3">
              {NEXT_STEPS.map((point) => (
                <li key={point} className="flex items-start gap-3 text-sm leading-relaxed text-[rgb(var(--ink)_/_70%)]">
                  <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-accent-600" aria-hidden="true" />
                  {point}
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-xl border border-[rgb(var(--border))] bg-[rgb(var(--bg))] p-6">
            <p className="text-xs font-semibold uppercase tracking-wide text-[rgb(var(--ink)_/_50%)]">A note on credentials</p>
            <p className="mt-3 text-sm leading-relaxed text-[rgb(var(--ink)_/_65%)]">
              Every API key and webhook secret is shown to you exactly once, at creation. Dasenter never displays it
              again afterward, so store it in your backend&apos;s own secrets/environment configuration immediately.
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              <Link href="/learn-more/api" className="btn-secondary">
                API reference
              </Link>
              <Link href="/learn-more/webhooks" className="btn-secondary">
                Webhooks reference
              </Link>
              <Link href="/learn-more/javascript-sdk" className="btn-secondary">
                JavaScript SDK
              </Link>
              <Link href="/learn-more/security" className="btn-secondary">
                Security
              </Link>
            </div>
          </div>
        </div>
      </Section>

      <Section className="pb-24">
        <div className="card flex flex-col items-center gap-6 bg-ink-950 px-8 py-14 text-center shadow-glow">
          <h2 className="max-w-xl text-2xl font-bold text-white sm:text-3xl">Ready to open the dashboard?</h2>
          <a
            href={DASENTER_APP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-semibold text-ink-950 transition hover:bg-accent-100"
          >
            Open Dashboard <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </Section>
    </>
  );
}
