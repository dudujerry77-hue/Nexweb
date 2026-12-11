import type { Feature } from './features';

// Shopify and WooCommerce are hidden from the site for now. Their pages are
// kept here, unchanged, so they can be brought back by moving these entries
// into `features` (and CONNECTOR_SLUGS / CONNECTOR_TYPES) in ./features.ts.
// Nothing imports this file, so none of this text is in the built site.
export const hiddenFeatures: Feature[] = [
  {
    slug: 'shopify',
    title: 'Shopify',
    tagline: 'Real OAuth. Enter your domain, approve, done.',
    category: 'Connectivity',
    summary: 'Connect a Shopify store through Shopify\'s own real OAuth flow — no manual key copying at all.',
    whatIsIt: [
      'A real Shopify app integration: you type your shop\'s domain into Dasenter, approve the install on Shopify\'s own domain, and Dasenter automatically starts receiving your real order webhooks.',
    ],
    whyItMatters: [
      'Unlike WooCommerce (a plugin you install and configure yourself), Shopify apps use a standard OAuth handshake — you never see or copy a credential at all; Shopify and Dasenter exchange it directly.',
    ],
    howItWorks: [
      'Entering your shop domain and clicking Connect sends you to Shopify\'s own real consent screen, on Shopify\'s domain, to approve the install.',
      'Once approved, Shopify redirects back and Dasenter stores an encrypted access token for that shop. From then on, real order webhooks from Shopify are verified (Shopify\'s own HMAC scheme, independently checked) and turned into real Dasenter orders automatically.',
    ],
    howToUse: [
      'Open Integrations for the store and find the Shopify card.',
      'Type your shop domain (e.g. `your-store` or `your-store.myshopify.com`) and click Connect.',
      'Approve the install on Shopify\'s own real consent screen.',
      'You\'re redirected back to Dasenter, and the card shows Connected with your shop domain.',
    ],
    example: [
      'The order webhook receiver has been fully verified with realistic, correctly-signed Shopify order payloads: a valid signature creates a real order, a bad signature is rejected, and a redelivered order id is safely treated as a duplicate rather than processed twice.',
    ],
    limitations: [
      'The one real gap: the OAuth code-for-token exchange itself has not yet been run against a real Shopify Partner account and store — everything around it (the install redirect\'s shape, the webhook receiver, both HMAC schemes) is verified, but that one specific network call needs a real Shopify account to confirm end-to-end.',
      'Only available at all when this Dasenter instance has real Shopify API credentials configured — otherwise the card explains it\'s not available yet rather than showing a dead button.',
      'Only order creation is received today — there is no webhook receiver yet for a later order status change made in Shopify itself, so a Shopify order stays whatever status it started at in Dasenter.',
    ],
    related: ['integrations', 'api', 'security'],
    tutorial: {
      whatItDoes: 'Connects a real Shopify store to Dasenter through Shopify\'s own OAuth approval screen — no key to copy anywhere.',
      whatYouNeed: ['A Shopify store', 'A Dasenter account with at least one store', 'Two minutes'],
      steps: [
        'Open Integrations for the store you want to connect.',
        'Find the Shopify card and type your shop domain into the box.',
        'Click Connect — you\'ll be sent to Shopify\'s own site to approve the install.',
        'Approve it. You\'re redirected straight back to Dasenter.',
        'Check the card — it should now show Connected along with your shop domain.',
      ],
      successLooksLike: 'The Shopify card shows "Connected: your-store.myshopify.com", and placing a real test order on that Shopify store makes it appear in Dasenter shortly after.',
      commonMistake: 'Typing a domain that isn\'t a real `.myshopify.com` address gets rejected before anything is attempted — use the exact domain shown in your Shopify admin.',
      capabilitySupport: 'Not supported yet: this connector only receives real order webhooks today. There\'s no product Push/Pull path built for Shopify — it\'s inbound orders only, for now.',
      dataSupport: 'Currency is real — whatever currency the Shopify order itself carries, passed straight through. No product data comes through this connector at all yet, only orders. Orders always land as pending: a later status change made in Shopify itself is never relayed (see Limitations).',
    },
  },
  {
    slug: 'woocommerce',
    title: 'WooCommerce',
    tagline: 'Dedicated WooCommerce connection is coming soon.',
    category: 'Connectivity',
    summary: 'The native WooCommerce connector is not available yet. Connect a WooCommerce site through the Dasenter API or Webhooks today.',
    whatIsIt: [
      'The dedicated WooCommerce connector is planned and is not available in the Dasenter dashboard yet. A WooCommerce store can still send orders through the Dasenter API or a signed Dasenter Webhooks integration.',
    ],
    whyItMatters: [
      'A native connector could simplify setup for businesses that already use WooCommerce. Until it is built, the existing API and Webhooks options are the supported ways to send data to Dasenter.',
    ],
    howItWorks: [
      'There is no dedicated WooCommerce plugin, OAuth install, or WooCommerce webhook receiver in the current connector. The Dasenter API and Webhooks can be integrated from a WooCommerce site by its owner or developer.',
    ],
    howToUse: [
      'Open the store in Dasenter and choose Dasenter API or Dasenter Webhooks.',
      'Follow that connection guide to configure your server. Keep API keys and webhook signing secrets on the server, never in browser code.',
      'Have your WooCommerce backend send order events using the chosen connection, then check the Dasenter Orders page.',
      'Use a supported Dasenter connection method until the native WooCommerce connector is released.',
    ],
    example: [
      'A WooCommerce backend can send an order to Dasenter through the API or Webhooks. The dashboard does not currently install or configure this connection automatically.',
    ],
    limitations: [
      'The dedicated WooCommerce connector is not available yet. There is no plugin download, OAuth flow, automatic webhook registration, or WooCommerce-specific product/order sync in this connector.',
      'The generic Dasenter API and Webhooks remain available for a custom integration. See those guides for their current behavior and limits.',
    ],
    related: ['api', 'integrations', 'products'],
    tutorial: {
      whatItDoes: 'The dedicated WooCommerce connector is coming soon. You can connect a WooCommerce backend through the available Dasenter API or Webhooks.',
      whatYouNeed: ['A WordPress site running WooCommerce', 'A Dasenter store', 'A backend developer or server setup for the API or Webhooks option'],
      steps: [
        'In Dasenter, open the store and choose Dasenter API or Dasenter Webhooks.',
        'Follow the selected guide to set up the server connection. Do not place a secret API key in browser code.',
        'Configure your WooCommerce backend to send orders through that connection.',
        'Place a test order and confirm it appears on the Dasenter Orders page.',
      ],
      successLooksLike: 'A test order sent by your configured API or Webhooks integration appears in the Dasenter Orders list.',
      commonMistake: 'The WooCommerce card in the connector type switcher is marked Coming soon. Use the available Dasenter API or Webhooks connection instead of looking for a plugin download.',
    },
  },
];
