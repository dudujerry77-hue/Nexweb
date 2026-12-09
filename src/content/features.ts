// Single source of truth for every "Learn More" page and every feature card
// on the homepage. Every claim here must correspond to real, implemented
// Dasenter functionality. Anything not actually built is labeled explicitly
// with `comingSoon` rather than described as available today.

export type FlowStep = {
  label: string;
  detail?: string;
};

/** A real, copy-pasteable code example — always labeled with its real language/format (JavaScript, Python, Bash, HTML, JSON, ...), never left unlabeled. */
export type CodeExample = { caption: string; language: string; code: string };

/**
 * A short, beginner-friendly walkthrough for one feature — rendered on its
 * own page via the feature detail page's Tutorial button. Every field here
 * follows the same rule as the rest of this file: only real, verified
 * Dasenter behavior, never an invented endpoint/field/header. Omitted
 * entirely (not just empty) for a page that isn't an actionable, hands-on
 * workflow (e.g. Security, Analytics, Reports, DIC) — see the Tutorial
 * button's own gating logic in learn-more/[slug]/page.tsx.
 */
export type Tutorial = {
  whatItDoes: string;
  whatYouNeed: string[];
  steps: string[];
  /**
   * Real backend/API examples, when the feature actually involves one —
   * omitted for pure-UI features. An array (not a single example) so a
   * connectivity tutorial (API, Webhooks, JavaScript SDK) can show the
   * same real call in more than one language/shape — a developer whose
   * backend isn't in the first language shown still sees something they
   * can copy directly, rather than one example they have to translate
   * themselves.
   */
  backendExamples?: CodeExample[];
  successLooksLike: string;
  commonMistake: string;
  /**
   * What it actually takes to make Product Push/Pull "supported" through
   * this specific connector — omitted for a feature where push/pull isn't
   * a relevant concept at all (e.g. Stores, Orders). Exists because the
   * dashboard's own Push control reports "Outbound sync not currently
   * supported" per-connector, and that message alone doesn't explain why,
   * or what (if anything) would change it — this is the honest answer,
   * connector by connector, including the ones where the answer is "it
   * can't be, by design."
   */
  capabilitySupport?: string;
  /**
   * A real, runnable implementation of whatever capabilitySupport just
   * described in prose — e.g. the actual receiver code a connected store
   * needs to genuinely accept Dasenter's outbound Push. Rendered
   * collapsed, behind a "See more" toggle, directly under the
   * capabilitySupport card — never replacing that description, only
   * backing it with real code. Omitted where there's nothing to build
   * (e.g. a connector where the honest answer is "this isn't possible by
   * design," not "here's how").
   */
  capabilitySupportCode?: CodeExample[];
  /**
   * What actually comes through this connector, concretely — currency
   * handling, order status support, and which product fields (images,
   * variants, categories, custom attributes) really get populated versus
   * just accepted by the schema. Every connector's `productCapabilities`
   * flags look identical; this is the honest, per-connector answer for
   * what that sameness hides.
   */
  dataSupport?: string;
};

export type Feature = {
  slug: string;
  title: string;
  tagline: string;
  category: 'Core' | 'Connectivity' | 'Operations' | 'Trust';
  /** Short line shown on homepage/learn-more cards. */
  summary: string;
  whatIsIt: string[];
  whyItMatters: string[];
  /** An optional visual flow, rendered as a step diagram. */
  flow?: { caption: string; steps: FlowStep[] };
  howItWorks: string[];
  howToUse: string[];
  /**
   * Optional second numbered walkthrough, for the rare feature with two
   * distinct actors (e.g. a developer's steps vs. a customer's steps) —
   * every other feature has exactly one audience and omits this.
   */
  secondaryHowTo?: { heading: string; items: string[] };
  example: string[];
  /** Real, copy-pasteable snippets or terminal transcripts — optional; most features don't need one. */
  codeExamples?: CodeExample[];
  limitations: string[];
  comingSoon?: string[];
  related: string[];
  tutorial?: Tutorial;
};

export const features: Feature[] = [
  {
    slug: 'stores',
    title: 'Store Management',
    tagline: 'One organization, many stores each with its own data.',
    category: 'Core',
    summary: 'Every website, app, or point of sale you run lives in Dasenter as its own isolated store.',
    whatIsIt: [
      'A Store in Dasenter represents one storefront a website, an app, or a physical/restaurant point of sale. A business (an "organization" in Dasenter) can create as many stores as it operates, and every store keeps its own products, orders, customers, inventory, and integrations, completely separate from every other store.',
      'Every store also carries a product ownership mode: `nexora_managed`, where products are created and edited directly in the Dasenter dashboard, or `developer_owned`, where a developer\'s own backend is the source of truth and products arrive the same way orders do pushed in through the API or a webhook.',
    ],
    whyItMatters: [
      'Running three websites usually means three separate admin panels, three separate places to check for a new order, and no single view of the business. Store isolation lets Dasenter hold all of that side by side without any of it leaking into the wrong place a staff member assigned to one store can never see another store\'s orders or customers, even by guessing a URL.',
    ],
    howItWorks: [
      'Every record that belongs to a store orders, products, customers, inventory, integrations, API keys, notifications carries that store\'s id, and every store carries its organization\'s id. Every request, whether it comes from a logged-in dashboard session or a store-scoped API key, is resolved to an organization first, and every database query is filtered by it. Changing an id in a URL to try to reach another organization\'s store returns "not found," not "forbidden"  Dasenter never confirms that a resource exists before confirming you\'re allowed to see it.',
      'A store\'s own status (Pending, Connected, or Disconnected) is a summary of its integrations\' real, verified state never a label a click can set on its own. See Integrations for exactly how that\'s derived.',
    ],
    howToUse: [
      'Create a store from the Stores page: give it a name and a type (restaurant, fashion, retail, or electronics). Type is a category for your own reference only it never affects which connection methods are available; every store gets access to the exact same real integrations afterward.',
      'Switch between stores using the store switcher every other page (Products, Orders, Integrations, Analytics) scopes itself to whichever store is currently selected.',
      'Decide the store\'s product mode in Settings: keep it Dasenter-managed if you want to create and edit products in the dashboard, or switch it to developer-owned if your own system already owns the product catalog.',
      'Assign staff to specific stores with specific permissions (view orders, manage orders, view products, manage products, view customers) if more than one person needs access.',
    ],
    example: [
      'The demo organization used throughout Dasenter\'s own testing runs three stores side by side GrubGlass, Jeremiah Fashion, and Tech Store each with its own products, its own orders, and its own integrations. Selecting one never shows a trace of another\'s data.',
    ],
    limitations: [
      'Staff are added directly today there is no invite-by-email flow yet for bringing a new staff member onto a store.',
    ],
    related: ['integrations', 'products', 'orders', 'security'],
    tutorial: {
      whatItDoes: 'Creates a Store record representing one website, app, or point of sale you run.',
      whatYouNeed: ['A Dasenter account with the Owner role', 'A name for the store'],
      steps: [
        'Open Stores from the sidebar.',
        'Click + New store.',
        'Enter a name and pick a Type (restaurant, fashion, retail, or electronics).',
        'Click Create.',
      ],
      successLooksLike: 'The new store appears in your store list, and the store switcher at the top of the dashboard can select it.',
      commonMistake: 'Type is a category for your own reference only it never determines which connection methods are available. Every store gets the exact same real integrations on its own Integrations page afterward.',
    },
  },
  {
    slug: 'products',
    title: 'Product Management',
    tagline: 'One product catalog per store created here, or synced in from your own system.',
    category: 'Core',
    summary: 'Product cards, SKUs, images, and variants managed in Dasenter or synced in from a connected backend.',
    whatIsIt: [
      'Every store has its own product catalog, shown as product cards in the dashboard: name, SKU, price, currency, images, categories, variants, custom fields, and stock status (including a configurable low-stock threshold). A `nexora_managed` store creates and edits products directly in the dashboard including drag-and-drop image upload. A `developer_owned` store instead receives products from its own backend, the same way it receives orders, and the Products page becomes read-only for that store.',
      'Products are matched by SKU. Whether a product arrives through the dashboard, a webhook push, or a connected website\'s API, the same SKU on the same store always updates the same product it is never duplicated.',
    ],
    whyItMatters: [
      'A business with an existing catalog on their own website shouldn\'t have to retype every product into a second system by hand. A business without one shouldn\'t have to stand up a backend just to list what they sell. Dasenter supports both without pretending they\'re the same thing.',
    ],
    howItWorks: [
      'Creating a product in Dasenter does not, by itself, put it anywhere else it only exists in Dasenter until you explicitly Push it to a connected website. This is deliberate: Push is a distinct, visible action, never an automatic side effect of saving a product.',
      'A pushed-but-unchanged product is tracked, so repeated Push actions make real progress instead of resending everything every time — see Product Sync for exactly how Push and Pull work.',
      'Deletion is honest about where it actually reaches. Push, Pull, and Delete are independently declared capabilities for a connected destination one being supported never implies another is. When the connected destination genuinely supports delete, Dasenter asks you to confirm first (it will also attempt to delete the product from that website), attempts the real deletion, and only removes the Dasenter record once the destination genuinely confirms it or reports the real failure reason and keeps both records intact if it doesn\'t. When the destination doesn\'t support delete at all, Dasenter says so plainly and only removes its own local record the connected website\'s copy is left untouched, never silently.',
    ],
    howToUse: [
      'Open Products for the selected store and choose "Add product."',
      'Fill in the SKU, name, price, currency, stock and low-stock threshold, and any images, categories, variants, or custom fields.',
      'Save — the product now exists in Dasenter only.',
      'When you\'re ready for it to reach the connected website, use Push (see Product Sync).',
      'To delete a product, use its Delete action Dasenter tells you upfront whether the connected website genuinely supports deletion too, and only ever reports success once that\'s actually true.',
    ],
    example: [
      'On GrubGlass, a menu item like "Jollof Rice + Chicken" is created once in Dasenter with its SKU, price, and photo, then pushed to the restaurant\'s own backend  from there it appears as a real product card on the GG storefront.',
    ],
    limitations: [
      'A `developer_owned` store\'s catalog cannot be edited from the Dasenter dashboard by design it flows in from the developer\'s own system.',
      'Product delete is currently only implemented for the Dasenter Webhooks (`custom_webhook`) connector, and only where a destination URL is actually configured for that store elsewhere, Dasenter honestly reports deletion as unsupported rather than guessing.',
    ],
    related: ['product-sync', 'inventory', 'stores', 'api'],
    tutorial: {
      whatItDoes: 'Adds one product to a store\'s own catalog inside Dasenter.',
      whatYouNeed: ['A Dasenter-managed store that is actually Connected', 'A SKU, name, and price for the product'],
      steps: [
        'Open Products for the selected store.',
        'Click + New product.',
        'Fill in SKU, name, price, and any images, categories, variants, or custom fields.',
        'Save.',
      ],
      backendExamples: [
        {
          caption: 'Creating the same product via the API instead (POST /api/products)',
          language: 'Bash',
          code: `curl -X POST https://app.dasenter.com/api/products \\
  -H "Authorization: Bearer nx_live_your_key" \\
  -H "Content-Type: application/json" \\
  -d '{
    "storeId": "your_store_id",
    "sku": "SHOE-001",
    "name": "Running Shoe",
    "price": 15000,
    "currency": "NGN",
    "quantity": 20,
    "lowStockThreshold": 5
  }'`,
        },
      ],
      successLooksLike: 'The product appears as a card on the Products page. It exists in Dasenter only it is not sent anywhere else yet.',
      commonMistake: 'Saving a product never sends it to a connected website automatically. Creating and Pushing are two separate, visible actions see Product Sync.',
    },
  },
  {
    slug: 'product-sync',
    title: 'Product Push & Pull',
    tagline: 'Explicit, verified synchronization, never a silent guess.',
    category: 'Core',
    summary: 'Push sends products to a connected website\'s backend. Pull brings them back. Both confirm what actually happened.',
    whatIsIt: [
      'Push and Pull are the two directions products move between Dasenter and a connected website\'s own backend, over the outbound side of a Dasenter Webhooks (`custom_webhook`) integration.',
      'Push sends a product from Dasenter to the destination the merchant configured. Pull asks that same destination for its current product list and brings the results back into Dasenter, updating existing products by SKU rather than duplicating them.',
    ],
    whyItMatters: [
      'A sync feature that just flips a UI badge to "success" the instant you click the button isn\'t telling you anything real. Dasenter only reports success once the destination itself has actually confirmed it; everything else is reported honestly as failed, unverifiable, or unsupported, so you can trust what the dashboard tells you.',
    ],
    flow: {
      caption: 'Push',
      steps: [
        { label: 'Dasenter', detail: 'You choose Push on a product' },
        { label: 'Signed request', detail: 'HMAC-signed, sent to the destination URL you configured' },
        { label: 'Connected website backend', detail: 'Must respond 200 with a real confirmation' },
        { label: 'Website', detail: 'Product now live on the storefront' },
      ],
    },
    howItWorks: [
      'Push All processes every eligible product for a store in a batch (capped at 50 per request, reported as `truncated: true` if there were more; a second Push All call picks up exactly where the first left off, including retrying anything that failed, never re-sending what already succeeded). Push Selected pushes only the product cards you\'ve explicitly checked (capped at 500 ids per request).',
      'For each product, Dasenter signs a request with the same HMAC scheme used for inbound webhooks and sends it to the outbound URL configured on the integration. The destination must answer with HTTP 200 and a body confirming `{ status: "ok", action: "created" | "updated" }` for Dasenter to report it as genuinely pushed. A non-2xx response, a malformed body, or the request never landing at all is reported as `failed` or `unverifiable` respectively, never silently treated as success.',
      'Pull sends a signed read request to the same configured destination and expects back a real product list. New SKUs become new products; existing SKUs update the matching product in place, so nothing is duplicated, and a product manually removed from Dasenter can be restored by pulling it back in.',
      'The first Pull for a store does not have to be triggered manually. Once every required native integration for that store has genuinely connected, Dasenter automatically performs an initial Pull, one time, using the same real signed request described above rather than a placeholder or forced success. A store\'s existing products are synchronized this way without anyone needing to click Pull first.',
      'Before either operation ever opens a network connection, the destination address is checked against Dasenter\'s outbound safety rules (see Security), so a merchant-configured URL can never be turned into a way to reach infrastructure it shouldn\'t.',
    ],
    howToUse: [
      'Configure the outbound destination URL on the store\'s Dasenter Webhooks integration (its own signing secret is generated at the same time).',
      'From Products, use "Push All" to send every eligible product, or select specific cards and use "Push Selected."',
      'Check each product\'s push status (pushed, failed, or unverifiable) directly on its card.',
      'Use "Pull" any time you want to bring the destination\'s current product list back into Dasenter again; the automatic initial Pull only ever runs once, right after the store\'s integrations first connect.',
    ],
    example: [
      'This exact flow has been run against a real local backend for GrubGlass (GG): a signed product request from Dasenter reaches the GG backend, which writes it to its own `products.json` and serves it to the GG storefront. Pulling reverses the direction: GG\'s current product list is read back into Dasenter and matched by SKU, restoring anything that had been removed locally.',
    ],
    limitations: [
      'Push and Pull are only implemented for the Dasenter Webhooks (`custom_webhook`) integration today. A store must configure that integration\'s outbound destination for either to work; without one configured, both correctly report `unsupported` rather than pretending to succeed.',
    ],
    related: ['products', 'webhooks', 'integrations', 'security'],
    tutorial: {
      whatItDoes: 'Sends a product to your connected website\'s backend (Push), or reads that backend\'s current catalog back into Dasenter (Pull).',
      whatYouNeed: [
        'A store with a Dasenter Webhooks integration',
        'That integration\'s outbound destination URL actually configured',
        'The destination backend genuinely running and reachable',
      ],
      steps: [
        'Configure the outbound destination URL on the store\'s Dasenter Webhooks integration.',
        'From Products, use Push All or Push Selected.',
        'Check each product\'s push status (Pushed, Failed, or Could not be verified) directly on its card.',
      ],
      backendExamples: [
        {
          caption: 'What your destination backend must respond with to count as a genuine push',
          language: 'JSON',
          code: `// Dasenter POSTs a signed request to your configured URL:
// headers: x-nexora-signature, x-nexora-timestamp
// body: { "event": "product.push", "data": { sku, name, price, ... } }

// Your backend must respond 2xx with:
{ "status": "ok", "action": "created", "productRef": "SHOE-001" }`,
        },
      ],
      successLooksLike: 'The product card shows Pushed, and the connected website\'s own backend genuinely has the product verified by its real response, not assumed.',
      commonMistake: 'Push and Pull only work for the Dasenter Webhooks integration, and only once a destination URL is actually configured. Without one, Dasenter reports unsupported honestly rather than pretending to succeed.',
    },
  },
  {
    slug: 'orders',
    title: 'Orders',
    tagline: 'Every order, from every connected store, in one place.',
    category: 'Core',
    summary: 'Your website takes the order. Your backend sends it to Dasenter. Dasenter keeps it against the right store.',
    whatIsIt: [
      'An Order in Dasenter represents one real transaction from a connected store: a customer, line items, a total, a currency, and a status (pending, confirmed, preparing, shipped, delivered, or cancelled). Orders are always attributed to the store and, transitively, the organization that owns them.',
    ],
    whyItMatters: [
      'A business running several storefronts otherwise has to check several separate order inboxes. Dasenter gives every connected store one destination for its orders, viewable and manageable from a single dashboard, without merging or confusing which order belongs to which store.',
    ],
    flow: {
      caption: 'How an order reaches Dasenter',
      steps: [
        { label: 'Customer', detail: 'Places an order on the website' },
        { label: 'Website backend', detail: 'Processes payment/checkout' },
        { label: 'Signed request', detail: 'Sent server-to-server with a scoped API key' },
        { label: 'Dasenter', detail: 'Order stored against the correct store' },
        { label: 'Dashboard', detail: 'Order appears live, notification fires' },
      ],
    },
    howItWorks: [
      'A connected store\'s own backend never the customer\'s browser sends the order to Dasenter, either as a direct API call (`POST /api/orders`) authenticated with a store-scoped secret API key, or as a signed webhook event (`order.created`). The sender chooses a stable `externalId`/`event_id` for the order, which Dasenter uses to guarantee that a retried or duplicated delivery never creates a second order.',
      'Once stored, the order appears on the dashboard immediately over a live connection (Server-Sent Events) no page refresh needed and a notification is raised. `order.updated` and `order.cancelled` events keep the order\'s status current as the connected backend reports changes.',
      'The Orders page loads the newest orders first and never silently limits how much history is reachable a "See more" control loads further, older pages of the exact same store\'s order history on demand, so an order from days or weeks ago stays reachable, not just today\'s.',
      'Changing an order\'s status, when the store has a destination configured to receive it, sends a signed push to that destination and reports exactly what happened. `{status:"ok"}` from the destination means its own server genuinely validated and saved the new status that is a real, verified fact, and Dasenter says so ("the connected website\'s server confirmed the status was saved"). It is NOT the same claim as the destination\'s customer-facing storefront already showing the new status, since that depends on how and when that storefront itself refreshes or syncs; Dasenter never states or implies the storefront has updated unless that was independently verified too.',
      'Both the Orders table (Print) and an individual order\'s own page (Print) produce a printed page containing only that order information itself, its items, customer, totals, payment, and status never the surrounding dashboard shell (sidebar, header, or notifications).',
    ],
    howToUse: [
      'Connect a Dasenter API or Dasenter Webhooks integration for the store (see Integrations).',
      'Have your website\'s backend call `POST /api/orders` (API key) or `POST /api/webhooks/orders` (signed webhook) the moment a real order is placed  see API and Webhooks.',
      'Watch the order arrive on the Orders page in real time, and manage its status as it progresses.',
      'Use "See more" at the bottom of the Orders table to load older history for the selected store whenever you need it.',
      'Use Print on the Orders page for a printable version of the current table, or open one order and use its own Print button for just that order\'s details.',
      'Enable order notifications in Settings if you want an active, repeating reminder until each new order is acknowledged — see Notifications.',
    ],
    example: [
      'On the real GG test setup, a checkout on the GG storefront is handled by the GG backend, which then calls Dasenter\'s order endpoint directly the order lands in Dasenter\'s Orders page for the GrubGlass store within the same request cycle.',
    ],
    limitations: [
      'Dasenter only ever receives orders that a connected backend sends it it does not read a website\'s checkout directly or reconstruct orders from anything else.',
      'Order-status push requires the store\'s Dasenter Webhooks integration to have a destination configured; without one, a status change still saves in Dasenter but Dasenter says so honestly instead of claiming the connected website was notified.',
    ],
    related: ['api', 'webhooks', 'notifications', 'stores'],
    tutorial: {
      whatItDoes: 'Receives one real order from your connected website\'s backend and stores it against the right store.',
      whatYouNeed: ['A Dasenter API integration for the store', 'The generated secret API key (nx_live_...)'],
      steps: [
        'Set up a Dasenter API integration for the store and copy the generated key.',
        'Have your backend call POST /api/orders with that key the moment a real order is placed.',
        'Watch the order arrive on the Orders page live.',
      ],
      backendExamples: [
        {
          caption: 'A real order create request (POST /api/orders)',
          language: 'Bash',
          code: `curl -X POST https://app.dasenter.com/api/orders \\
  -H "Authorization: Bearer nx_live_your_key" \\
  -H "Content-Type: application/json" \\
  -d '{
    "storeId": "your_store_id",
    "externalId": "ORDER-123",
    "customer": { "name": "Jane Doe", "phone": "08012345678" },
    "items": [{ "name": "Running Shoe", "quantity": 1, "price": 15000 }],
    "total": 15000,
    "currency": "NGN"
  }'`,
        },
      ],
      successLooksLike: 'The order appears on the Orders page immediately (no refresh needed), and a notification fires.',
      commonMistake: 'storeId in the request body must match the store the API key was actually issued for a mismatched pair is rejected, not silently redirected to the right store.',
    },
  },
  {
    slug: 'integrations',
    title: 'Integrations',
    tagline: 'Setup is not the same claim as connected.',
    category: 'Connectivity',
    summary: 'Three real ways to connect a website to Dasenter, each one Pending until it actually proves the connection works.',
    whatIsIt: [
      'An integration links one store to one connection method: the Dasenter API, Dasenter Webhooks, or the Dasenter JavaScript SDK. Setting one up generates the credentials a connected backend needs (an API key, a webhook secret, or a public SDK key), but setting it up is only ever the first step.',
    ],
    whyItMatters: [
      'A "Connect" button that immediately shows "Connected" the moment it\'s clicked isn\'t telling you anything true: nothing has actually talked to Dasenter yet. Dasenter deliberately keeps a freshly set-up integration in a Pending state until it observes a real, authenticated request or webhook from the website it was configured for, so the dashboard never claims a connection exists before it genuinely does.',
    ],
    flow: {
      caption: 'Integration lifecycle',
      steps: [
        { label: 'Set up', detail: 'Credentials generated' },
        { label: 'Pending', detail: 'Waiting for a real, authenticated request' },
        { label: 'Connected', detail: 'A genuine request or webhook has landed' },
        { label: 'Paused / Disconnected', detail: 'Explicit user action, traffic is rejected' },
      ],
    },
    howItWorks: [
      'Every integration has an intent (what you asked it to be: connected, paused, or disconnected) and a separate verification signal (whether real traffic has actually landed since it was last reconnected). The status shown on screen folds both together: a freshly set-up integration whose intent is "connected" but which has never received a genuine request still displays as Pending, not Connected.',
      'Pausing an integration is real backend enforcement, not a cosmetic label: a paused integration\'s API key or webhook secret stays valid, but every inbound request is actually rejected while paused. Resuming brings it back without needing a new credential. Disconnecting revokes every credential outright; reconnecting the same provider on the same store reuses the original integration record (never a duplicate) but starts verification over, so a reconnected integration is Pending again until a new, genuine request arrives.',
      'For the JavaScript SDK specifically, setup gives you the real values your website needs (the SDK script URL, your store ID, a public key, and the API base URL), but the integration stays Pending until your website actually loads the script and a real request reaches Dasenter. Only then can it become Connected.',
      'A store itself only shows as fully Connected once every one of its required native integrations, the Dasenter API, Dasenter Webhooks, and the Dasenter JavaScript SDK, has individually and genuinely verified. Saving configuration for one of them, or even two of the three, is never enough on its own; the store stays Pending until all three have actually verified.',
    ],
    howToUse: [
      'Open Integrations for the selected store and choose Dasenter API, Dasenter Webhooks, or Dasenter JavaScript SDK.',
      'Follow the setup instructions for that method and copy the generated credential, shown once.',
      'Wire it into your website or backend exactly as instructed.',
      'Watch the integration move from Pending to Connected once Dasenter receives a genuine request, which can take anywhere from seconds to as long as it takes your website to actually make that first call.',
      'Manage an already-connected integration (pause, resume, or disconnect) from that store\'s own page, not from the setup page.',
    ],
    example: [
      'GrubGlass\'s Dasenter Webhooks integration stayed Pending immediately after setup, and only became Connected once a real, signed request was sent from a script standing in for its backend, exactly the same path a genuine storefront takes.',
    ],
    comingSoon: [
      'A native Android SDK (an embeddable library for a third-party Android app) is documented as an intended architecture, but is not built. An Android app should reach Dasenter through its own backend using the same API/webhook paths a website uses — Dasenter\'s own first-party mobile app already does exactly this.',
    ],
    limitations: [
      'The three native integration paths, the Dasenter API, Dasenter Webhooks, and the Dasenter JavaScript SDK, are what make a store fully Connected: all three have to genuinely verify. WooCommerce, Shopify, and Dasenter Checkout (see their own pages) are real, additional ways to get those three connections in place without hand-writing the integration yourself.',
      'Shopify\'s install redirect and order webhook receiver are both real and verified; the one remaining unverified step is the OAuth code-for-token exchange itself, which needs a real Shopify Partner account to confirm end-to-end.',
    ],
    related: ['api', 'webhooks', 'javascript-sdk', 'security'],
    tutorial: {
      whatItDoes: 'Connects one store to a real connection method and generates the credentials your backend needs.',
      whatYouNeed: ['A store', 'Access to that website\'s own backend/server-side code, to store a credential'],
      steps: [
        'Open Integrations for the selected store.',
        'Choose Dasenter API, Dasenter Webhooks, or Dasenter JavaScript SDK.',
        'Copy the generated credential shown once.',
        'Wire it into your backend and send a real request.',
      ],
      successLooksLike: 'The integration moves from Pending to Connected once Dasenter actually receives a genuine request not the moment you save the setup form.',
      commonMistake: 'Saving credentials only finishes setup; it does not prove anything on its own. A store shows fully Connected only once all three required integrations have independently, genuinely verified.',
    },
  },
  {
    slug: 'developer-install',
    title: 'DIC',
    tagline: 'A short code a developer can hand a customer instead of a credential.',
    category: 'Connectivity',
    summary: 'DIC (Developer Installation Code) is a temporary code a developer generates to authorize a website connection to Dasenter — no API key, store id, or password ever changes hands. The redemption side (a Terminal panel that discovers the real website, confirms it with the customer, and provisions the actual integrations automatically) is fully built and works end-to-end — but its only customer-facing entry point is currently switched off, so a customer can\'t reach it through the product yet.',
    whatIsIt: [
      'A DIC is an opaque, single-use, expiring code — never a password, API key, or webhook secret — tied to one developer-registered, domain-verified project. It identifies a project, nothing else.',
      'Generating a DIC is real and available today for a verified Developer Project. The redemption side — a real discovery handshake, an identity confirmation, and automatic provisioning of the API/Webhooks/SDK integrations — is also genuinely built and tested. What isn\'t available yet is a way for an ordinary customer to actually reach it: the one UI entry point for it (a "DT" button on the Integrations page) is intentionally disabled and labeled Coming Soon.',
    ],
    whyItMatters: [
      'The obvious alternative — a developer creates the store and emails the customer a live API key — means a real credential changed hands and has to be trusted not to leak. A DIC carries nothing sensitive, so there\'s nothing to leak, and the developer never gets access to the customer\'s Dasenter account.',
    ],
    howItWorks: [
      'A developer registers a project and proves domain ownership once — before that, a project cannot issue a DIC at all. Each DIC is single-use, tied to that one verified project.',
      'Redeeming a code runs a real discovery handshake against the project\'s verified domain, then asks the customer to confirm the discovered site\'s identity before anything is created. Confirming either reconnects an existing store that already matches that domain, or creates a brand-new one — either way, Dasenter then automatically provisions the real Dasenter API, Webhooks, and JavaScript SDK integrations for it, the same as setting each up by hand would. All of this genuinely runs correctly today — it\'s only reachable from a customer\'s own dashboard yet.',
    ],
    howToUse: [
      'As the developer: register a project, verify its domain, then generate a DIC. There\'s currently nowhere for a customer to redeem it from within the product, so hold onto it until that\'s enabled.',
    ],
    example: [
      'A developer can register a project, verify its domain, and generate a real DIC today. The other half — a customer typing that code in to connect their store — is real, tested code with no customer-facing way to trigger it yet.',
    ],
    comingSoon: [
      'A customer-facing way to redeem a DIC (the Terminal panel\'s entry point on the Integrations page) is built but intentionally disabled today.',
    ],
    limitations: [
      'A project must pass domain verification before it can issue a DIC at all.',
      'A DIC is single-claim: once one customer organization redeems it, no other organization can use the same code.',
    ],
    related: ['integrations', 'stores'],
  },
  {
    slug: 'api',
    title: 'The Dasenter API',
    tagline: 'A documented REST API for connecting your own backend.',
    category: 'Connectivity',
    summary: 'Store-scoped, key-authenticated endpoints for orders, products, inventory, and more.',
    whatIsIt: [
      'The Dasenter API is a REST API your own backend can call directly, server to server, to push orders and products into Dasenter, or to read back what\'s stored there. It\'s the same API the dashboard itself is built on, authenticated a different way for machine callers.',
    ],
    whyItMatters: [
      'A business with its own backend shouldn\'t have to reshape its whole system around Dasenter. The API lets an existing system push and pull data on its own terms, on its own schedule, using a scoped credential that only ever touches the one store it belongs to.',
    ],
    howItWorks: [
      'Every request is authenticated one of two ways: a dashboard session (an httpOnly cookie, used by the Dasenter dashboard itself), or an API key (`Authorization: Bearer nx_live_...`, used by a store\'s own backend). An API key is bound to exactly one store and carries an explicit list of scopes, for example `orders:write` or `products:write`, so a leaked or misused key can only do what it was actually issued to do, and only for that one store.',
      'Every response is consistent JSON: `{ "data": ... }` on success, or `{ "error": { "code", "message" } }` on failure, using standard HTTP status codes. Every query, regardless of how it was authenticated, is filtered by the caller\'s organization and store before it ever reaches the database, so an id belonging to someone else\'s store simply doesn\'t exist as far as that request is concerned.',
    ],
    howToUse: [
      'Set up a Dasenter API integration for the store (see Integrations) and copy the generated secret key, shown once, at creation.',
      'Store that key securely in your backend\'s own environment/secrets, never in a browser or mobile app.',
      'Call the relevant endpoint (for example `POST /api/orders` for a new order, or `POST /api/products` for a new product) with the key in the `Authorization` header.',
      'Read the response\'s `data`/`error` shape to confirm what actually happened before considering the operation successful.',
    ],
    example: [
      'A store\'s own backend can call `POST /api/orders` the moment a customer checks out, and the order appears in Dasenter within the same request; this is exactly the path exercised against the real GG backend.',
    ],
    limitations: [
      'An API key only ever authenticates server-to-server calls; it is never meant to be embedded in a browser page or mobile app. Client-side, browser-safe signals go through the JavaScript SDK\'s separate, deliberately low-privilege public key instead.',
    ],
    related: ['orders', 'products', 'webhooks', 'security'],
    tutorial: {
      whatItDoes: 'Gives your own backend a secret key so it can talk to Dasenter directly — create an order the moment a customer checks out, add a product, or read back what\'s already there.',
      whatYouNeed: [
        'A Dasenter account with at least one store already created',
        'Access to your own backend\'s code, so you can add one line to its .env file',
        'Five minutes',
      ],
      steps: [
        'Log in to your Dasenter dashboard.',
        'At the top of the page, use the store switcher to pick the store you want to connect (skip this if you only have one store).',
        'Click Integrations in the left-hand menu.',
        'Find the card labeled "Dasenter API" and click the Set Up API button on it.',
        'Dasenter creates a real secret key and shows it to you once, right there on the screen. Copy the whole thing immediately — if you navigate away before copying it, you cannot see it again (you\'d need to generate a new one).',
        'Open your own backend project — not a website page, the server code that runs privately on your computer or hosting provider.',
        'Paste the key into that backend\'s .env file (or wherever it keeps secret settings), on its own line, e.g. API_SECRET=nx_live_<the key you copied>.',
        'Save the file. This alone does nothing yet — now actually start (or restart) your backend so it reads the new value into memory.',
        'Pick one of the three examples below, matching whatever language your backend is written in, and swap in your real key and store ID.',
        'Run it. If you see a reply that starts with {"data": ..., you just connected successfully.',
      ],
      backendExamples: [
        {
          caption: 'Using curl (works in any terminal, no code required) — creates a real order',
          language: 'Bash',
          code: `curl -X POST https://app.dasenter.com/api/orders \\
  -H "Authorization: Bearer nx_live_<your-generated-key>" \\
  -H "Content-Type: application/json" \\
  -d '{
    "storeId": "your_store_id",
    "externalId": "ORDER-123",
    "customer": { "name": "Jane Doe" },
    "items": [{ "name": "Running Shoe", "quantity": 1, "price": 15000 }],
    "total": 15000
  }'`,
        },
        {
          caption: 'Using Node.js (18 or newer — fetch is already built in) — creates a real product',
          language: 'JavaScript',
          code: `const res = await fetch('https://app.dasenter.com/api/products', {
  method: 'POST',
  headers: {
    Authorization: 'Bearer nx_live_<your-generated-key>',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({
    storeId: 'your_store_id',
    sku: 'SHOE-001',
    name: 'Running Shoe',
    price: 15000,
  }),
});
const result = await res.json();
console.log(result); // { data: { id: "...", sku: "SHOE-001", ... } }`,
        },
        {
          caption: 'Using Python (the requests library) — reads back the store\'s own orders',
          language: 'Python',
          code: `import requests

response = requests.get(
    "https://app.dasenter.com/api/orders",
    params={"storeId": "your_store_id"},
    headers={"Authorization": "Bearer nx_live_<your-generated-key>"},
)
print(response.json())  # { "data": { "orders": [...], "total": 3, ... } }`,
        },
      ],
      successLooksLike: 'Whatever language you used, the reply is real JSON shaped like {"data": ...} and, for a create call, a new order or product genuinely shows up in the Dasenter dashboard immediately — no refresh needed.',
      commonMistake: 'Saving the .env file does not, by itself, do anything — you must actually start (or restart) your backend afterward so it reads the new key into memory. Also: this key is for your backend only. Never paste it into a website\'s HTML, a mobile app, or anywhere a stranger could view your page source and read it — for a browser page, use the JavaScript SDK\'s separate public key instead.',
      capabilitySupport: 'There is no separate "Push"/"Pull" button for this connector, because the direction is already reversed: your own backend calls `POST /api/products` (and `PATCH`/`GET`) whenever it wants, on its own schedule. There\'s nothing to configure to "make it supported" — it\'s a direct API call, always available the moment your key works.',
      dataSupport: 'The most complete connector: any 3-letter currency code, images, variants, categories, and up to 30 custom attributes all pass straight through. Order status (pending/confirmed/preparing/shipped/delivered/cancelled) can be set on creation and changed afterward with your own follow-up calls — there\'s no separate status-update endpoint restriction here.',
    },
  },
  {
    slug: 'webhooks',
    title: 'Webhooks',
    tagline: 'Signed, verified events, in both directions.',
    category: 'Connectivity',
    summary: 'Inbound events from your backend, and outbound product sync: both signed, both verified.',
    whatIsIt: [
      'Dasenter Webhooks let a connected store\'s backend send Dasenter events as they happen (a new order, an updated product, a stock change) instead of Dasenter having to be asked. The same mechanism runs in reverse for outbound product Push: Dasenter signs a request to a destination URL the merchant configured, the same way an inbound webhook is signed.',
    ],
    whyItMatters: [
      'An endpoint that accepts unsigned data from the internet is an open door. Every webhook Dasenter accepts or sends is cryptographically signed and time-stamped, so a request can\'t be replayed later, forged by a third party, or tampered with in transit without Dasenter noticing and rejecting it outright.',
    ],
    howItWorks: [
      'Every webhook carries an `x-nexora-signature` header (an HMAC-SHA256 of the timestamp and the raw request body, using a secret generated specifically for that integration) and an `x-nexora-timestamp` header these exact header names are part of the real protocol. Dasenter rejects anything older than five minutes (replay protection) and recomputes the signature itself using a constant-time comparison, never a simple string match, before touching the payload at all. A mismatch is rejected outright with `401 invalid_signature`.',
      'Every accepted event is recorded by its sender-chosen `event_id` before any side effect happens. A redelivered event with the same id is recognized as a duplicate and safely ignored: the sender gets back a normal success response either way, so retrying after a timeout is always safe, never a risk of double-processing.',
      'Supported inbound events cover orders (`order.created`, `order.updated`, `order.cancelled`), products (`product.created`, `product.updated`, `product.deleted`), inventory (`inventory.updated`), and customers (`customer.created`, `customer.updated`).',
      'Generating and saving a webhook signing secret only finishes setup; it does not, by itself, verify the integration. Dasenter waits for your backend to actually send a genuine, correctly signed request or event before the integration can move from Pending to Connected, so treat "saved" and "verified" as two separate, sequential steps.',
    ],
    howToUse: [
      'Set up a Dasenter Webhooks integration for the store and copy the generated signing secret, shown once.',
      'Have your backend compute the HMAC signature over the exact raw request body, using the current unix timestamp, and send both as headers alongside the JSON event.',
      'Choose a stable, unique id for every event you send, since this is what makes retries safe.',
      'For outbound product sync, configure a destination URL on the integration; Dasenter will sign every Push request to it the same way.',
      'Protect the signing secret exactly like an API key: store it only in your backend\'s own environment or secrets configuration, and never in a browser, mobile app, or public repository.',
    ],
    example: [
      'The real GG backend verifies every signed product-push request from Dasenter using the shared secret, and rejects anything with an incorrect signature: this exact rejection path has been tested against it, alongside the successful signed and accepted path.',
    ],
    limitations: [
      'A webhook is only as reliable as the sender\'s own retry behavior. Dasenter documents clear status codes (2xx accepted, 401 bad signature, 422 invalid payload, 429 rate limited, 5xx retry-safe) so an integrator knows exactly when retrying helps and when it won\'t.',
    ],
    related: ['product-sync', 'api', 'integrations', 'security'],
    tutorial: {
      whatItDoes: 'Lets your backend tell Dasenter the moment something real happens — a new order, a stock change, a product edit — instead of Dasenter having to keep asking.',
      whatYouNeed: [
        'A Dasenter account with at least one store already created',
        'Access to your own backend\'s code (webhooks are signed, so this can\'t be done from a plain browser page)',
        'Ten minutes',
      ],
      steps: [
        'Log in to your Dasenter dashboard and, if you have more than one store, pick the right one with the store switcher.',
        'Click Integrations in the left-hand menu.',
        'Find the card labeled "Dasenter Webhooks" and click Set Up Webhooks.',
        'Dasenter creates a real signing secret and shows it once, right there on the screen. Copy the entire value immediately — you cannot see it again afterward.',
        'Open your own backend\'s code and save that secret in its .env file, e.g. WEBHOOK_SECRET=whsec_<the secret you copied>.',
        'Save the file, then actually start (or restart) your backend so the new value is loaded.',
        'Every time something happens worth telling Dasenter about, your backend needs to "sign" the message before sending it — this just means running the exact message text through a locking formula (HMAC-SHA256) together with your secret, which produces a code nobody else could produce without knowing the same secret. The examples below do this exact step for you in two languages.',
        'Send the signed event with a POST request to the matching endpoint, for example POST /api/webhooks/inventory for a stock change.',
        'Check the reply: {"status":"processed"} means Dasenter accepted it for real.',
      ],
      backendExamples: [
        {
          caption: 'Using Node.js — signs and sends a real stock-change event',
          language: 'JavaScript',
          code: `const crypto = require('crypto');

const secret = 'whsec_<your-generated-secret>';
const timestamp = Math.floor(Date.now() / 1000); // must be the current time, in seconds
const body = JSON.stringify({
  event: 'inventory.updated',
  store_id: 'your_store_id',
  event_id: 'evt_unique_id_123', // any value YOU choose, unique per event
  data: { sku: 'SHOE-001', quantity: 8, low_stock_threshold: 5 },
});

// The "lock" Dasenter checks against — it re-computes this same formula on
// its end using your secret, and only accepts the request if the two match.
const signature = 'sha256=' + crypto.createHmac('sha256', secret).update(\`\${timestamp}.\${body}\`).digest('hex');

await fetch('https://app.dasenter.com/api/webhooks/inventory', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    'x-nexora-signature': signature,
    'x-nexora-timestamp': String(timestamp),
  },
  body, // send this exact same string you just signed — do not rebuild it
});`,
        },
        {
          caption: 'Using Python — the same signed event, step for step',
          language: 'Python',
          code: `import hmac, hashlib, time, json, requests

secret = "whsec_<your-generated-secret>"
timestamp = str(int(time.time()))  # current time, in whole seconds, as text
body = json.dumps({
    "event": "inventory.updated",
    "store_id": "your_store_id",
    "event_id": "evt_unique_id_123",
    "data": {"sku": "SHOE-001", "quantity": 8, "low_stock_threshold": 5},
})

signature = "sha256=" + hmac.new(
    secret.encode(), f"{timestamp}.{body}".encode(), hashlib.sha256
).hexdigest()

requests.post(
    "https://app.dasenter.com/api/webhooks/inventory",
    data=body,  # send the exact same text you just signed, not requests' own json= re-encoding
    headers={
        "Content-Type": "application/json",
        "x-nexora-signature": signature,
        "x-nexora-timestamp": timestamp,
    },
)`,
        },
      ],
      successLooksLike: 'Dasenter replies 200 with {"status":"processed"} (or "duplicate" if you safely retried the same event_id) — and on the dashboard, the product\'s stock number or order actually updates.',
      commonMistake: 'The single most common mistake: signing one version of the message text and then sending a slightly different one (extra spaces, different key order, re-encoded by a library). The signature only matches if the exact same text is signed and sent — always sign the final string first, then send that literal string, never rebuild it afterward. Separately: saving the secret in .env does not verify the integration by itself — your backend actually has to send one correctly signed request before it moves from Pending to Connected.',
      capabilitySupport: 'This is the one native connector where Push/Pull genuinely exist — but Push specifically stays "not supported" on the Products page until you also set a destination URL on this integration\'s own setup page (Outbound product push destination). Inbound events (orders, inventory, products) work as soon as your backend sends its first correctly-signed request; outbound Push needs that one extra step first. Setting the URL alone isn\'t enough, though — your side also has to genuinely receive and correctly respond to what Dasenter sends there. That\'s the real, exact contract below.',
      capabilitySupportCode: [
        {
          caption: 'Receiving Push — Dasenter POSTs a signed product to your destination URL; every field below is real, so map each one, not just sku/name/price',
          language: 'JavaScript',
          code: `const crypto = require('crypto');
const express = require('express');
const app = express();
app.use(express.text({ type: '*/*' })); // raw text body — required to verify the signature exactly as sent

const OUTBOUND_SECRET = process.env.DASENTER_OUTBOUND_SECRET; // shown once on the Webhooks setup page

app.post('/dasenter/products', (req, res) => {
  const timestamp = req.header('x-nexora-timestamp');
  const signature = req.header('x-nexora-signature');

  const expected = 'sha256=' + crypto
    .createHmac('sha256', OUTBOUND_SECRET)
    .update(\`\${timestamp}.\${req.body}\`)
    .digest('hex');

  if (signature !== expected) {
    return res.status(401).json({ error: 'invalid signature' });
  }

  const { event, data: product } = JSON.parse(req.body); // event === "product.push"

  // This is the full, real shape of every product Dasenter ever sends —
  // support all of it, or a shopper on your own site sees stale or missing
  // data even though Dasenter thinks it already told you.
  const {
    sku,                // your own stable identifier — always present, never changes
    name,
    description,        // optional — may be absent, don't overwrite yours with blank
    price,               // integer, smallest currency unit (e.g. kobo, cents)
    currency,            // e.g. "NGN", "USD" — resend for EVERY product when a merchant changes their store's currency, not just new ones
    images = [],         // images[0] is the cover image; may be an empty array
    quantity,            // stock count — see the caveat below, this is not always fresh
    categories = [],     // plain strings, e.g. ["Groceries", "Snacks"]
    status,              // "active" | "draft" | "archived"
    variants = [],       // [{ name, sku, price, quantity }]
    attributes = {},     // developer-defined custom fields, e.g. { color: "Red", weight_kg: 1.2 }
  } = product;

  const existing = findProductBySku(sku); // your own lookup — decides created vs. updated below

  saveProduct({
    sku,
    name,
    description: description ?? existing?.description ?? '',
    price,
    currency,
    coverImage: images[0] ?? existing?.coverImage ?? null,
    gallery: images,
    // Quantity IS always included here, but changing stock alone (a
    // dashboard inventory edit, or an order automatically decrementing it)
    // does NOT by itself trigger a new push today — you'll only get a
    // fresher number the next time some other edit happens to push this
    // product again. Don't build a live "in stock" badge on this alone.
    quantity: quantity ?? existing?.quantity,
    categories,
    // Dasenter only distinguishes "active" from "not active" — draft and
    // archived both mean the same thing to you: don't show it to shoppers.
    visible: status === 'active',
    variants: variants.map((v) => ({ name: v.name, sku: v.sku, price: v.price, quantity: v.quantity })),
    customFields: attributes,
  });

  // This exact shape is what makes Dasenter count the push as genuinely
  // confirmed, not just "sent" — anything else (a different status field,
  // a non-2xx, no body at all) reports as failed or unverifiable instead.
  res.json({ status: 'ok', action: existing ? 'updated' : 'created', productRef: sku });
});

app.listen(3000);`,
        },
        {
          caption: 'Receiving Pull — Dasenter GETs the same destination URL (also signed) when you click "Pull from website"',
          language: 'JavaScript',
          code: `app.get('/dasenter/products', (req, res) => {
  const timestamp = req.header('x-nexora-timestamp');
  const signature = req.header('x-nexora-signature');

  // Same signature check as Push, but signed over an empty body (a GET
  // carries none) — sign("") instead of sign(req.body).
  const expected = 'sha256=' + crypto
    .createHmac('sha256', OUTBOUND_SECRET)
    .update(\`\${timestamp}.\`)
    .digest('hex');

  if (signature !== expected) {
    return res.status(401).json({ error: 'invalid signature' });
  }

  const products = /* your own real product list, mapped to Dasenter's shape */ [
    { sku: 'SHOE-001', name: 'Running Shoe', price: 15000, currency: 'NGN' },
  ];

  // Dasenter only accepts this exact shape — a bare array, or a
  // differently-named field, is reported as an unparseable response.
  res.json({ products });
});`,
        },
      ],
      dataSupport: 'Just as complete as the Dasenter API: any currency, full images/variants/categories/custom attributes on products. Order status is genuinely two-way here — an order.updated or order.cancelled event from your backend changes the real status in Dasenter at any point after creation, not just at the start.',
    },
  },
  {
    slug: 'javascript-sdk',
    title: 'JavaScript SDK',
    tagline: 'Lightweight, low-privilege website monitoring.',
    category: 'Connectivity',
    summary: 'A small script that reports real website problems to Dasenter, never a way to write business data.',
    whatIsIt: [
      'The Dasenter JavaScript SDK is a small script you add to your website that reports client-side signals back to Dasenter: page views, an optional visitor identity, and automatic error/crash monitoring. It authenticates with a `publicKey` that is deliberately low-privilege: it can only ever send read-scope telemetry, never write orders, products, inventory, or customers.',
    ],
    whyItMatters: [
      'A key embedded in a browser page is, by definition, visible to anyone who views the page source. Rather than pretend that isn\'t true, the SDK\'s public key is built to be safe even when it leaks: it cannot forge an order, alter a product, or read another store\'s data, because the server rejects any write attempt authenticated with it, regardless of what the request claims to be.',
    ],
    howItWorks: [
      'Once `Dasenter.init({ storeId, publicKey, apiBase })` runs on a page, the SDK automatically captures uncaught JavaScript errors, unhandled promise rejections, failed `fetch()` calls, and `console.error()` calls, and reports them to Dasenter\'s monitoring feed. No extra code is required, and it is switchable off with `autoCapture: false` in favor of manual `captureError`/`captureCrash`/`captureMessage` calls.',
      'Repeated occurrences of the same underlying problem are grouped into one issue on the Dasenter side (by error type, message, and page) rather than flooding the dashboard with duplicates; see Reports.',
      'The same script also automatically captures real page-load performance on every page view — Navigation Timing, Paint Timing, and Largest Contentful Paint — feeding the store\'s Performance & Uptime numbers without any extra code.',
    ],
    howToUse: [
      'Set up a Dasenter JavaScript SDK integration for the store (see Integrations for exactly how this reaches Connected).',
      'Copy the generated script tag, store ID, public key, and API base URL from the setup page.',
      'Add the script tag to your website and call `Dasenter.init(...)`.',
      'Optionally call `Dasenter.trackPageView()` and `Dasenter.identify(...)`, or leave automatic monitoring to run on its own.',
    ],
    example: [
      'The setup page for a JavaScript SDK integration shows the real script URL, store ID, public key, and API base URL for that exact store (never placeholder or invented values), and the integration remains Pending until that exact configuration is actually loaded by a real page.',
    ],
    limitations: [
      'The SDK is a monitoring/telemetry connector, not a product- or order-write channel. Creating orders or writing products always requires a store\'s own backend calling the API or Webhooks paths with a secret key that never touches a browser.',
    ],
    related: ['integrations', 'reports', 'security'],
    tutorial: {
      whatItDoes: 'Adds a small script tag to your website that quietly watches for real problems (a broken page, a JavaScript error, a failed checkout call) and reports them to Dasenter — no backend, no secret key, nothing to install.',
      whatYouNeed: [
        'A Dasenter account with at least one store already created',
        'Access to your website\'s HTML (anywhere you can paste a <script> tag)',
        'Five minutes — this one has no .env file and no server restart at all',
      ],
      steps: [
        'Log in to your Dasenter dashboard and pick the right store with the store switcher, if you have more than one.',
        'Click Integrations in the left-hand menu.',
        'Find the card labeled "Dasenter JavaScript SDK" and click Set Up JavaScript SDK.',
        'Dasenter shows you a real script tag, plus your store ID, a public key, and the API address to use — all four are already filled in with your real values, ready to copy.',
        'Copy that whole block and paste it into your website\'s HTML, just before the closing </body> tag, on every page you want watched.',
        'That\'s it for the basic setup — reload your website once in a real browser tab. Just loading the page with the script on it is what moves the integration from Pending to Connected.',
        'Everything from here is optional extra detail you can add if you want more than automatic monitoring — see the three examples below.',
      ],
      backendExamples: [
        {
          caption: 'Step 1 — the basic setup (paste this once; automatic monitoring starts immediately)',
          language: 'HTML',
          code: `<script src="https://your-dasenter-host/sdk/nexora.js"></script>
<script>
  Dasenter.init({ storeId: "your_store_id", publicKey: "nx_public_xxxxx", apiBase: "https://app.dasenter.com" });
  // From this line on, JavaScript errors, failed fetch() calls, and
  // console.error() calls on this page are already being watched —
  // you don't have to write anything else for that part.
</script>`,
        },
        {
          caption: 'Optional — tell Dasenter who a real visitor is, once they log in or check out',
          language: 'JavaScript',
          code: `Dasenter.identify({ email: "shopper@example.com" });
// Call this any time you already know who the visitor is — right after
// login or at checkout is usually the natural place.`,
        },
        {
          caption: 'Optional — report a problem yourself, in your own words, instead of waiting for a crash',
          language: 'JavaScript',
          code: `Dasenter.captureMessage("Checkout button did nothing", "warning");
// Use this for a real problem your own code notices that isn't a
// JavaScript crash — for example, a button click that silently failed.`,
        },
      ],
      successLooksLike: 'The integration card moves from Pending to Connected the moment a real page with the script on it actually loads in a browser and runs init().',
      commonMistake: 'The public key shown here is meant to be visible in your page\'s source — that\'s fine, it can only ever send one-way telemetry and can never create an order, write a product, or read anything back. Never confuse it with the separate, secret key from the Dasenter API tutorial, and never put that other key in a browser page.',
      capabilitySupport: 'Push/Pull are never "supported" for this connector, by design — its public key can only ever send read-scope telemetry, so Dasenter refuses any write it\'s asked to make regardless of what the request claims. There is no setting that changes this. If your website needs its product catalog, the Frontend SDK is the connector built for that instead.',
      dataSupport: 'No currency, product, or order status data moves through this connector at all — it only ever reports monitoring signals (errors, performance, page views, an optional visitor identity), never business data of any kind.',
    },
  },
  {
    slug: 'frontend-sdk',
    title: 'Frontend SDK',
    tagline: 'For a website with no backend server at all.',
    category: 'Connectivity',
    summary: 'Report products from a static site and pull your real catalog back — no backend, one script tag.',
    whatIsIt: [
      'The Frontend SDK is a separate, standalone connector for a website that has no backend server of its own — a genuinely static site. It shares the same low-privilege public-key script as the JavaScript SDK (there is no other way to work without a server), but it is its own connector with its own key: connecting it never touches or requires the JavaScript SDK, and connecting both to the same store at once is completely normal.',
    ],
    whyItMatters: [
      'A static site has nowhere to hide a secret key, and Dasenter can\'t push data to a server that doesn\'t exist. Rather than leave a no-backend site with no real option, the Frontend SDK inverts both directions: the page itself reports what it sees (Dasenter.trackProduct) and pulls what it needs (Dasenter.getProducts), instead of Dasenter writing to it or reading from it directly.',
    ],
    howItWorks: [
      'Dasenter.trackProduct({ sku, name, price, currency, imageUrl }), called on a product page, reports a low-trust "sighting" — it never writes straight into the real catalog. It lands in a review queue ("Detected from your website" on the Products page) that a real person approves before it becomes a real Product; a leaked public key can only ever spam that queue, never forge catalog data.',
      'Dasenter.getProducts() is the reverse direction: since there\'s no server for Dasenter to push to, the page fetches its own store\'s real, active catalog instead — id, sku, name, price, currency, imageUrl, and quantity for each product.',
      'Once a product is real (approved, or added any other way), a plain Dasenter Checkout link for its SKU lets the same static site take a real order, with no backend, closing the loop from "reported" to "orderable."',
    ],
    howToUse: [
      'Set up a Frontend SDK integration for the store (see Integrations).',
      'Copy the generated script tag, store ID, public key, and API base URL from the setup page — same shape as the JavaScript SDK\'s snippet.',
      'Add the script tag to your website and call Dasenter.init(...).',
      'On each product page, also call Dasenter.trackProduct({ sku, name, price, currency, imageUrl }).',
      'Anywhere you want to show your real catalog, call Dasenter.getProducts() and render the result yourself — the SDK returns the data, your own code builds the cards.',
    ],
    example: [
      'A real static test site (no backend, no server code at all) connected with a Frontend SDK public key, reported a sample product, had it approved from the dashboard\'s "Detected from your website" queue, then pulled that same real product back with Dasenter.getProducts() and rendered it with a working Dasenter Checkout order link — all four steps run against real endpoints, not a mock.',
    ],
    limitations: [
      'Dasenter.getProducts() only returns raw data — it does not render any HTML or styling. Turning that data into visible product cards is real JavaScript you write yourself.',
      'There is no Push from Dasenter to a Frontend SDK-connected site — nothing exists on the other end to receive one. Pull (Dasenter.getProducts()) is the only direction data actually moves toward the site.',
      'Dasenter.trackProduct() never writes the real catalog directly, even for a store owner who trusts their own key completely — every sighting goes through the review queue first, with no way to skip that step.',
      'Dasenter.getProducts() returns at most 200 products per call, alphabetically by name — there is no page/cursor parameter today, so a catalog larger than that needs its own splitting logic on top; Dasenter doesn\'t tell you there were more.',
    ],
    related: ['integrations', 'javascript-sdk', 'checkout', 'products'],
    tutorial: {
      whatItDoes: 'Connects a website with no backend server at all — report the products you have with one function call, and pull your real catalog back with another, no server required for either.',
      whatYouNeed: [
        'A Dasenter account with at least one store already created',
        'Access to your website\'s HTML (anywhere you can paste a <script> tag) — no backend, no .env file',
        'Ten minutes',
      ],
      steps: [
        'Log in to your Dasenter dashboard and pick the right store with the store switcher, if you have more than one.',
        'Click Integrations in the left-hand menu, or pick "Frontend" on the store page\'s connector-type switcher.',
        'Find the card labeled "Dasenter Frontend SDK" and click Set Up.',
        'Dasenter shows you a real script tag, plus your store ID, a public key, and the API address to use — all four already filled in with your real values.',
        'Copy that whole block and paste it into your website\'s HTML, just before the closing </body> tag.',
        'On each product page, add one more call: Dasenter.trackProduct({ sku, name, price, currency, imageUrl }) with that product\'s real details.',
        'Reload your website once in a real browser tab — that alone moves the integration from Pending to Connected.',
        'Open your Dasenter dashboard\'s Products page and look for "Detected from your website" — review and click Add to catalog on anything you actually sell.',
        'Anywhere on your site you want to show your catalog, call Dasenter.getProducts() and loop over the result to build your own product cards.',
      ],
      backendExamples: [
        {
          caption: 'Step 1 — the basic setup, plus reporting one product',
          language: 'HTML',
          code: `<script src="https://your-dasenter-host/sdk/nexora.js"></script>
<script>
  Dasenter.init({ storeId: "your_store_id", publicKey: "nx_public_xxxxx", apiBase: "https://app.dasenter.com" });
  Dasenter.trackProduct({
    sku: "RICE-001",
    name: "Rice",
    price: 5000,
    currency: "NGN",
    imageUrl: "https://your-site.example.com/images/rice.jpg",
  });
</script>`,
        },
        {
          caption: 'Pulling your real catalog back and rendering it yourself — every field below is real, so use all of it, not just name/price',
          language: 'JavaScript',
          code: `Dasenter.getProducts().then((products) => {
  // Only active, approved products come back here — up to 200 of them,
  // alphabetically by name (no paging today, see Limitations).
  for (const product of products) {
    const {
      id,         // Dasenter's own internal id — not the same as sku, don't show it to shoppers
      sku,        // your real, stable identifier — use this to link to a Checkout order
      name,
      price,       // integer, smallest currency unit (e.g. kobo, cents)
      currency,    // e.g. "NGN", "USD" — always the store's real currency, never assume one
      imageUrl,    // may be null if the product has no image yet
      quantity,    // real stock count, as of the moment you called getProducts()
    } = product;

    const card = document.createElement('div');
    card.className = 'dasenter-product-card';
    card.innerHTML = \`
      <img src="\${imageUrl ?? '/placeholder.png'}" alt="\${name}" />
      <h3>\${name}</h3>
      <p>\${currency} \${price}</p>
      \${quantity > 0 ? \`<span>\${quantity} in stock</span>\` : '<span>Out of stock</span>'}
      <a href="/checkout/your_store_id?sku=\${encodeURIComponent(sku)}">Buy now</a>
    \`;
    document.getElementById('catalog').appendChild(card);
  }
});`,
        },
      ],
      successLooksLike: 'The integration card moves from Pending to Connected once a real page with the script on it loads and runs init(). Separately, a product you called trackProduct() on shows up under "Detected from your website" on the Products page, ready to approve.',
      commonMistake: 'Expecting trackProduct() to immediately create a real, orderable product — it doesn\'t. Every sighting waits in the review queue until a real person on the dashboard clicks Add to catalog; that\'s what makes it safe for this connector\'s key to sit in your page source.',
      capabilitySupport: 'Push doesn\'t exist for this connector — there\'s no backend on the other end for Dasenter to push to. Pull is what\'s actually supported: Dasenter.getProducts() fetches your real catalog on demand, as soon as at least one product has been approved from the review queue. Nothing needs separate configuration to turn Pull "on" — it works the moment you call it.',
      dataSupport: 'trackProduct() only ever carries sku, name, price, currency, and imageUrl — no variants, categories, or custom attributes, even after a real person approves it into the catalog. There\'s no order data at all: this connector never creates or updates an order, so order status doesn\'t apply — that\'s what Dasenter Checkout is for.',
    },
  },
  {
    slug: 'checkout',
    title: 'Dasenter Checkout',
    tagline: 'A plain link. No backend. No credential in your page source.',
    category: 'Connectivity',
    summary: 'A hosted checkout page you link to from any static website — zero code, zero backend, nothing that can leak.',
    whatIsIt: [
      'Dasenter Checkout is a real, Dasenter-hosted page a customer lands on after clicking a plain link on your website. There\'s no script to install and no credential of any kind in your page — the link itself just points at a URL shaped like `/checkout/YOUR_STORE_ID?sku=YOUR_SKU&quantity=1`.',
    ],
    whyItMatters: [
      'A key that can create real orders can never safely sit in a static page\'s own source — anyone viewing the page could copy it. Dasenter Checkout sidesteps that entirely: the page that actually creates the order lives on Dasenter\'s own domain and already knows the store from the URL, so your website never holds a credential at all.',
    ],
    howItWorks: [
      'The checkout page resolves the real product (name, price, image) straight from the Product row for that SKU — a customer can never submit their own price or total, no matter what the link says.',
      'Submitting the form creates a real order through the exact same path a live API call would, with `paymentStatus: "unpaid"` — no payment processor is wired in today, so the seller arranges payment with the buyer directly, the same way a WhatsApp/phone order already would.',
      'Only available for a `nexora_managed` store — one whose products are created and edited in the Dasenter dashboard itself. A `developer_owned` store already has its own backend, which is exactly what Checkout exists to avoid needing.',
    ],
    howToUse: [
      'Make sure the store\'s Product Mode is Dasenter-managed, and add at least one real product with a SKU.',
      'Build the link: `https://app.dasenter.com/checkout/YOUR_STORE_ID?sku=YOUR_SKU&quantity=1` (quantity is optional, defaults to 1).',
      'Put that link anywhere on your website — a plain `<a href="...">Buy now</a>` is all it takes.',
    ],
    example: [
      'A real Chromium run visited the hosted checkout page with nothing but a plain URL — no session, no API key — placed a real order, and confirmed it landed in the merchant\'s own Orders data with the correct customer, product, quantity, and server-computed total.',
    ],
    limitations: [
      'Only works for Dasenter-managed stores, not developer-owned ones.',
      'Order-capture only — no payment processor exists in Dasenter today, so every Checkout order starts unpaid and payment is arranged directly between seller and buyer.',
    ],
    related: ['integrations', 'stores', 'security'],
    tutorial: {
      whatItDoes: 'Lets a customer buy directly from your static website with one link — no backend, no API key, nothing to install.',
      whatYouNeed: ['A Dasenter-managed store', 'At least one product with a real SKU', 'Anywhere you can paste a plain link on your website'],
      steps: [
        'Open Stores, confirm the store\'s Product Mode is set to Dasenter-managed.',
        'Open Products for that store and note the SKU of the item you want to sell (add one first if there isn\'t one yet).',
        'Open that store\'s page and copy its Store ID.',
        'Build the link using the format below, swapping in your real Store ID and SKU.',
        'Paste that link anywhere on your website as a plain button or `<a>` tag.',
        'Click it yourself once to confirm it shows the right product and price before sharing it with real customers.',
      ],
      backendExamples: [
        {
          caption: 'The entire integration — one plain HTML link, nothing else',
          language: 'HTML',
          code: `<a href="https://app.dasenter.com/checkout/your_store_id?sku=RICE-001&quantity=1">
  Buy now
</a>`,
        },
      ],
      successLooksLike: 'Clicking the link opens a real Dasenter-hosted page showing the actual product name, price, and image, and submitting it creates a real order that appears in your dashboard immediately.',
      commonMistake: 'Using the wrong SKU (or one from a different store) shows "product not found" rather than a wrong item — the price and product always come from Dasenter\'s own records, never from anything the link itself claims.',
      capabilitySupport: 'Push/Pull don\'t apply here — Checkout isn\'t a catalog-sync channel, it\'s a hosted order page. It always reads the product it needs directly from Dasenter\'s own records at the moment someone clicks the link; there\'s nothing separate to configure to "support" that.',
      dataSupport: 'Currency is always whatever the product itself is already priced in — there\'s no currency field to set on the link. Every order starts pending and unpaid; nothing external can set or change its status through this connector, since there\'s no backend on the other side to send that update.',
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
    slug: 'notifications',
    title: 'Notifications & Order Reminders',
    tagline: 'A new order should be impossible to miss.',
    category: 'Operations',
    summary: 'Live notifications the moment an order or issue arrives, with repeating reminders until it\'s acknowledged.',
    whatIsIt: [
      'Dasenter pushes notifications to the dashboard the moment something happens a new order, a monitoring issue, or another organization-level event over a live connection, so the dashboard updates without a page refresh. Order notifications additionally support a repeating reminder: an in-app popup that keeps recurring at a configured interval until someone actually opens and acknowledges the order.',
    ],
    whyItMatters: [
      'A quiet notification that scrolls out of view is easy to miss during a busy shift. A repeating reminder with an optional spoken announcement keeps a new order in front of whoever is watching the dashboard until it\'s genuinely dealt with, not just glanced at.',
    ],
    howItWorks: [
      'The notification center (and the bell icon) aggregate events from every currently connected store the caller can access, each one carrying its own originating store so it\'s never ambiguous which store a notification belongs to. Organization-wide notifications always show regardless of any single store\'s connection status.',
      'For orders specifically, an in-app popup reminder recurs at the organization\'s configured interval, and can optionally be paired with a spoken voice announcement in the browser tab where the dashboard is open. Opening and acknowledging the order is the only thing that stops future reminders for it.',
      'A single outstanding order reminder shows its own full card with an Open Order button and a real countdown that pauses on hover and resumes from the exact point it paused, never restarting. Once a second order reminder arrives while one is already showing, they collapse into one compact "New orders received (N)" summary instead of stacking separate cards Open Order is not shown on the summary itself. Clicking it opens a scrollable list of the individual orders, each with its own Open Order button and its own independent countdown; the list has a fixed maximum height so it can never cover the whole screen, even with many outstanding orders on a small screen.',
    ],
    howToUse: [
      'Keep the dashboard open to receive live notifications and order reminders as they happen.',
      'Configure the reminder interval and whether voice announcements are enabled in Settings.',
      'Open a reminded order (directly from its card, or from the expanded list once several have grouped) to acknowledge it this is what stops it from reminding again.',
    ],
    example: [
      'A new order on a connected store triggers a popup with the order details; if it isn\'t opened, the same reminder repeats at the configured interval until it is. If a second order arrives before the first is acknowledged, the two collapse into "New orders received (2)" rather than showing as two overlapping cards.',
    ],
    limitations: [
      'Reminders the popup, sound, and voice announcement run in the browser tab where the Dasenter dashboard is actually open; they are not an OS-level push notification that reaches you while the dashboard is closed or the browser is not running.',
    ],
    related: ['orders', 'reports', 'stores'],
    tutorial: {
      whatItDoes: 'Shows a live popup and an active, repeating reminder the moment a new order arrives, until it\'s acknowledged.',
      whatYouNeed: ['The dashboard open in a browser tab', 'Order notifications enabled for your organization'],
      steps: [
        'Open Settings and enable order notifications.',
        'Set the reminder interval and whether voice announcements are on.',
        'Keep the dashboard tab open to receive live popups.',
      ],
      successLooksLike: 'A new order shows its own card with Open Order; a second order arriving before the first is acknowledged collapses into a "New orders received (N)" summary instead of stacking.',
      commonMistake: 'Reminders only run in the open browser tab they are not OS-level push notifications, so they won\'t reach you with the dashboard closed.',
    },
  },
  {
    slug: 'reports',
    title: 'Reports & Monitoring',
    tagline: 'Real problems from your real website automatically.',
    category: 'Operations',
    summary: 'JavaScript errors, network failures, and crashes from your connected website, grouped and surfaced live.',
    whatIsIt: [
      'Reports (Settings → Reports) show monitoring issues automatically reported by a connected website or backend JavaScript errors, unhandled promise rejections, failed network requests, console errors, and crashes not a form anyone fills out by hand.',
    ],
    whyItMatters: [
      'The first sign that something is broken on a connected storefront is often silence no one reports it until a customer complains. Automatic monitoring surfaces the underlying error the moment it actually happens, grouped so a recurring problem shows up once with an occurrence count, not as a flood of identical noise.',
    ],
    howItWorks: [
      'The JavaScript SDK\'s automatic capture (or a backend reporting with its own key) posts raw occurrences to Dasenter\'s monitoring endpoint. Dasenter groups them into one issue per distinct problem fingerprinted by error type, normalized message, and page/route so the same recurring error increments a counter and updates its "last seen" time instead of creating a new issue every time. A new occurrence on an issue already marked resolved reopens it.',
      'Every new issue (or reopened one) raises a notification and updates the dashboard live over the same real-time stream used for orders.',
    ],
    howToUse: [
      'Add the JavaScript SDK to your website (automatic monitoring is on by default once it\'s initialized) see JavaScript SDK.',
      'Open Settings → Reports to see issues grouped by store and status: unresolved, resolved, or ignored.',
      'Open an issue to see its recent raw occurrences for debugging context.',
      'Mark an issue resolved once it\'s fixed, or ignored if it\'s not worth tracking a real new occurrence will reopen a resolved issue automatically.',
    ],
    example: [
      'A JavaScript error thrown repeatedly on a connected storefront is captured automatically, grouped into a single issue with an increasing occurrence count, and shown live in Reports without anyone on the business side needing to notice or report it first.',
    ],
    limitations: [
      'Diagnostic data accepted alongside a reported issue is restricted to a strict allow-list (viewport size, user agent, app version) it is built so that passwords, keys, or session tokens can never be captured through this channel, even by accident.',
    ],
    related: ['javascript-sdk', 'notifications', 'analytics'],
  },
  {
    slug: 'inventory',
    title: 'Inventory',
    tagline: 'Stock levels that stay honest across every connected store.',
    category: 'Operations',
    summary: 'Track quantity and low-stock thresholds per product, updated from the dashboard or a connected backend.',
    whatIsIt: [
      'Inventory tracks quantity on hand and a low-stock threshold for each product. It updates either directly in the dashboard, or from a connected backend sending an `inventory.updated` event as stock actually changes on its side.',
    ],
    whyItMatters: [
      'Stock numbers that only exist in your website\'s own backend are invisible from the one place you\'re trying to run the whole business from. Feeding real inventory changes into Dasenter means low stock shows up where you\'re already looking, without a second system to check.',
    ],
    howItWorks: [
      'An `inventory.updated` webhook is the one path that changes stock quantity a `product.updated` event carrying an incidental quantity field is deliberately ignored for that purpose, so inventory can\'t drift out of sync from an unrelated product edit.',
      'Products at or below their configured low-stock threshold are surfaced directly in Analytics, so a shortage is visible without hunting through the full catalog.',
    ],
    howToUse: [
      'Set a quantity and low-stock threshold per product from the dashboard, or let a connected backend keep it current automatically.',
      'Check the Analytics overview for a running low-stock count and list.',
    ],
    example: [
      'A restaurant selling out of a menu item can have its connected backend send an `inventory.updated` event the moment stock hits zero, and the item shows up in Dasenter\'s low-stock list without anyone updating it by hand.',
    ],
    limitations: [
      'Inventory tracking is per product (and its variants, where a connector supports them) it does not model multi-location warehouse stock.',
    ],
    related: ['products', 'analytics', 'webhooks'],
    tutorial: {
      whatItDoes: 'Tracks stock quantity and a low-stock threshold per product, updated from the dashboard or a connected backend.',
      whatYouNeed: ['A product with inventory tracking', 'For automatic updates: a Dasenter Webhooks integration and its signing secret'],
      steps: [
        'Set a quantity and low-stock threshold when creating a product, or',
        'Have your backend send a signed inventory.updated webhook the moment stock actually changes.',
        'Check the Analytics overview for a running low-stock list.',
      ],
      backendExamples: [
        {
          caption: 'A real inventory update (POST /api/webhooks/inventory)',
          language: 'JSON',
          code: `{
  "event": "inventory.updated",
  "store_id": "your_store_id",
  "event_id": "evt_unique_id_124",
  "data": { "sku": "SHOE-001", "quantity": 0 }
}
// headers: x-nexora-signature, x-nexora-timestamp`,
        },
      ],
      successLooksLike: 'The product\'s stock number updates, and a low-stock notification fires if it drops to or below the threshold.',
      commonMistake: 'A product.updated event carrying a quantity field is deliberately ignored only a real inventory.updated event actually changes stock.',
    },
  },
  {
    slug: 'analytics',
    title: 'Analytics',
    tagline: 'A quick, honest read on how every connected store is doing.',
    category: 'Operations',
    summary: 'Revenue, order volume, low stock, and connection health for one store or the whole business.',
    whatIsIt: [
      'The Analytics overview summarizes a store\'s (or the whole organization\'s) recent activity: revenue over a chosen range, orders today, pending orders, low-stock products, how many stores are genuinely connected, and the most recent orders and notifications.',
    ],
    whyItMatters: [
      'Checking each store individually to understand how the business as a whole is doing doesn\'t scale past one storefront. One overview, computed the same honest way store status is computed everywhere else in Dasenter, gives a fast, trustworthy read without jumping between systems.',
    ],
    howItWorks: [
      'Revenue and order counts are computed over a selectable window (7, 30, or 90 days) from real stored orders cancelled orders are excluded from revenue. The connected-store count uses the exact same verified connection status shown on the Integrations and Store pages, never a separate or looser calculation, so the number on the overview always matches what you\'d see by checking each store yourself.',
    ],
    howToUse: [
      'Open the Analytics page and choose a store (or view the whole organization) and a time range.',
      'Use the low-stock list to jump straight to products that need restocking.',
      'Use the connected-store count as a fast sanity check that everything that should be talking to Dasenter actually is.',
    ],
    example: [
      'Across the three demo stores, the overview reports the real order and revenue totals recorded in Dasenter\'s database for the selected range not an estimate or a projection.',
    ],
    limitations: [
      'Analytics reflects what has actually been recorded in Dasenter it cannot report on activity that never reached Dasenter in the first place (for example, an order a disconnected integration never sent).',
    ],
    related: ['orders', 'inventory', 'reports'],
  },
  {
    slug: 'security',
    title: 'Security',
    tagline: 'Every claim of "connected" or "pushed" has to be earned.',
    category: 'Trust',
    summary: 'Store isolation, signed requests, scoped credentials, and outbound protections, explained without exposing how to break them.',
    whatIsIt: [
      'Dasenter\'s security model runs through everything described on this site: who can see what (isolation), what\'s allowed to prove itself (credentials and signatures), and what Dasenter refuses to do even if asked (server-side secrets, outbound safety checks).',
    ],
    whyItMatters: [
      'A control center that touches orders, products, and credentials for multiple businesses has to earn trust structurally, not just promise it. Every principle below exists because of a specific way that trust could otherwise be broken.',
    ],
    howItWorks: [
      'Store isolation: every request, whether a dashboard session or an API key, is resolved to an organization and store before any data is touched, and every database query is filtered by that resolved id. A mismatched id returns "not found," never "forbidden," so a client can\'t even confirm another tenant\'s resource exists.',
      'Server-side secrets: an API key\'s full value and a webhook\'s signing secret are shown exactly once, at creation, and never again; only a hashed/encrypted form is stored afterward. A public SDK key is the one credential deliberately designed to be safe even if it leaks, because it is rejected by every write endpoint regardless of what it claims.',
      'Signed, verified communication: every inbound webhook and every outbound product push is signed with HMAC-SHA256 and a timestamp, checked with a constant-time comparison (never a simple string match), and rejected outright, before the payload is even read, if the signature is wrong or the timestamp is older than five minutes.',
      'Outbound safety: before Dasenter ever pushes to or pulls from a merchant-configured destination URL, that address is checked against the private, loopback, link-local, and cloud-metadata ranges a malicious or compromised destination could otherwise use to reach infrastructure it shouldn\'t. This full check runs unconditionally in production; a narrow, explicit exception allows loopback addresses only in local development, so a real webhook receiver running on a developer\'s own machine can still be tested against.',
      'Rate limiting: dashboard sessions and API keys are both throttled, so a single client, compromised or just misbehaving, cannot overwhelm the system or brute-force its way through anything.',
      'Honest confirmation: a product Push or Pull is only ever reported as successful once the destination has genuinely confirmed it. Anything else (no response, a malformed response, an explicit rejection) is reported as exactly that, never smoothed over into a false "success."',
      'Verified account email: a password-based account is emailed a real one-time code at registration and can\'t access the dashboard until it\'s confirmed. A Google/GitHub account skips this step honestly, not by assumption: it\'s only ever marked verified when that provider itself reports the email as verified.',
    ],
    howToUse: [
      'Treat every API key and webhook secret as a real production credential: store it only in your own backend\'s environment, never in a browser, mobile app, or public repository.',
      'Rotate a credential immediately if you suspect it leaked; the old one is revoked the instant a new one is issued.',
      'Use the JavaScript SDK\'s public key for anything that runs in a browser; never a secret API key.',
      'Keep any `.env` file that holds real secrets out of version control entirely; it should never be committed to GitHub or any other repository.',
    ],
    example: [
      'The real GG integration has been tested with a deliberately wrong signature to confirm Dasenter rejects it outright, alongside the correctly-signed path that succeeds. Both the accept and the reject cases are real, tested behavior, not an assumption.',
    ],
    limitations: [
      'This page describes real, structural protections. It deliberately does not include implementation details (exact ranges, timing values, or internal error messages) that would help someone probe around them.',
    ],
    related: ['integrations', 'webhooks', 'api'],
  },
  {
    slug: 'developer-connection',
    title: 'Developer connection',
    tagline: 'Prepare a brief and invite a developer to start a project.',
    category: 'Connectivity',
    summary: 'Create a private website project request card that a developer can accept into their workspace.',
    whatIsIt: ['Developer connection lets a store owner prepare a website brief and share a private request card with a developer. Accepting the card creates a developer project; it does not install a connector or grant the developer access to store data.'],
    whyItMatters: ['The owner can describe the requested work and share contact details in one place before a developer begins.'],
    howItWorks: ['The owner creates a request card for a selected store. A developer opens the private link, signs in or creates a developer account, then accepts the request to create a project in their workspace.'],
    howToUse: ['Open the store and choose Developer connection.', 'Fill in the website and project details, then generate the request card.', 'Share the private card link only with the developer you chose.', 'The developer opens the card, signs in or registers, and chooses Accept and start project.'],
    example: ['A restaurant owner can describe a new website, list the expected pages, and share the request card with a developer.'],
    limitations: ['The request card is not an integration. It does not install Shopify or WooCommerce, connect a website, or transfer store data. The card includes the contact details entered by the owner, so share it only with the intended developer.'],
    related: ['stores', 'integrations', 'developer-install'],
    tutorial: {
      whatItDoes: 'Creates a private project brief that an invited developer can accept into their Dasenter developer workspace.',
      whatYouNeed: ['A Dasenter store', 'The website or project details you want to share', 'A developer to receive the private request link'],
      steps: [
        'Open the store and select Developer connection.',
        'Choose whether a website already exists. Enter its address when it does, then fill in the website type, page count, project description, and contact details.',
        'Select Generate card. Dasenter creates a private request link and displays its expiry date.',
        'Share the link with the developer you chose. The request card includes the brief and contact details.',
        'The developer signs in or creates a developer account, opens the card, and selects Accept and start project to create a project in their workspace.',
      ],
      successLooksLike: 'The developer project appears in the developer workspace after the developer accepts the request.',
      commonMistake: 'Generating the card does not connect a website or grant store access. The developer must accept it, and the required connection setup must still be completed separately.',
    },
  },
  {
    slug: 'shop-site',
    title: 'Shop site',
    tagline: 'Publish a customer-facing shop page for a Dasenter store.',
    category: 'Connectivity',
    summary: 'Create and publish a public product page backed by the selected store catalog.',
    whatIsIt: ['A shop site is a public product page hosted by Dasenter for a store. It displays the store catalog and gives customers a way to place orders.'],
    whyItMatters: ['A store can share its catalog and receive orders without first building a separate website.'],
    howItWorks: ['The owner configures the shop page from the store dashboard, tests its private preview, then publishes it. The shop page uses the store’s own products and settings.'],
    howToUse: ['Open a store and choose Shop site settings.', 'Set the page details and customer contact information, then save and run Test shop site.', 'Open the private test link and check the page.', 'After the test passes, choose Publish shop site.', 'If using a custom domain, add it in settings, create the displayed DNS record, and verify the domain.'],
    example: ['A store owner can publish a catalog page and share its public link with customers.'],
    limitations: ['A shop site is a Dasenter-hosted storefront, not an external website connector. A custom domain is not live until its ownership and DNS checks pass.'],
    related: ['stores', 'products', 'orders'],
    tutorial: {
      whatItDoes: 'Publishes a customer-facing shop page using the products and settings of one Dasenter store.',
      whatYouNeed: ['A Dasenter store', 'Products to show customers', 'The page details and customer contact information'],
      steps: [
        'Open the store and choose Shop site settings.',
        'Enter the page details and customer contact information, then save the settings.',
        'Choose Test shop site and open the private test link to review the page.',
        'After the test succeeds, choose Publish shop site.',
        'To use a custom domain, enter it in settings, add the displayed DNS record, and verify it before sharing the custom address.',
      ],
      successLooksLike: 'The shop page opens at its public address and displays the selected store’s products.',
      commonMistake: 'Saving settings alone does not publish a shop site. Run the test and then choose Publish shop site.',
    },
  },
];

export function getFeature(slug: string): Feature | undefined {
  return features.find((f) => f.slug === slug);
}

export function getRelatedFeatures(feature: Feature): Feature[] {
  return feature.related
    .map((slug) => getFeature(slug))
    .filter((f): f is Feature => Boolean(f));
}

// Every detail tutorial linked from the six connector types on /connect.
// The Dasenter API, Webhooks, and JavaScript SDK share one expandable
// navigation group; Checkout remains a separate product feature, not one of
// the connector types in the Dasenter store's selector.
export const CONNECTOR_SLUGS = ['api', 'webhooks', 'javascript-sdk', 'frontend-sdk', 'shopify', 'woocommerce', 'developer-connection', 'shop-site'] as const;

/** The six connector types shown on the Dasenter store's Connector type switcher. */
export type ConnectorType = { id: string; label: string; status: string } & (
  | { slug: string; children?: never }
  | { children: readonly string[]; slug?: never }
);
export const CONNECTOR_TYPES: readonly ConnectorType[] = [
  { id: 'dasenter', label: 'Dasenter', status: '3 options', children: ['api', 'webhooks', 'javascript-sdk'] },
  { id: 'frontend-sdk', label: 'Frontend', status: 'Available', slug: 'frontend-sdk' },
  { id: 'shopify', label: 'Shopify', status: 'Partly available', slug: 'shopify' },
  { id: 'woocommerce', label: 'WooCommerce', status: 'Coming soon', slug: 'woocommerce' },
  { id: 'developer-connection', label: 'Developer connection', status: 'Available', slug: 'developer-connection' },
  { id: 'shop-site', label: 'Shop site', status: 'Available', slug: 'shop-site' },
];
