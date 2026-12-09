// The Checker reference: for each connector, its checkers (in the order the
// Dasenter dashboard's Verify Connection window shows them), each with the
// errors it can show and how to fix them. Nothing else lives here — no
// description of the connector itself.
//
// Code examples are only on checkers whose fix is a change in the connected
// store's own files (backend or website). A checker that only looks inside
// Dasenter has no code, just a step-by-step guide to set it up.
//
// Every message is copied from the Dasenter code that produces it
// (integrationVerification.ts, jsSdkSiteCheck.ts, sdkLiveTests.ts, authz.ts and
// the /api/integrations/[id]/verify and connect-off* routes). A value that
// varies (a port, a status, an address) is written as <port>, <status> and so
// on. Code examples use string concatenation, never template literals, so
// this file never has to escape a dollar-brace.

export type ConnectorId = 'webhooks' | 'api' | 'js-sdk' | 'frontend-sdk';

export interface CheckerError {
  message: string;
  meaning: string;
  fix: string[];
}

export interface CheckerExample {
  caption: string;
  language: string;
  code: string;
}

export interface CheckerEntry {
  /** Unique within its connector; the page anchor is  <connector>-<id>. */
  id: string;
  name: string;
  errors: CheckerError[];
  examples: CheckerExample[];
}

export interface ConnectorGuide {
  id: ConnectorId;
  label: string;
  /** Verified Reconnect ON: every row of the Verify Connection window, in order. */
  on: CheckerEntry[];
  /** Verified Reconnect OFF: the lighter Verify Connection. */
  off: { entries: CheckerEntry[] };
}

// ─────────────────────────────── shared snippets ───────────────────────────────

const SIGNATURE_HELPER = `var crypto = require('crypto');

// Dasenter signs every request it sends your backend: HMAC-SHA256 of
//   timestamp + "." + rawBody
// keyed with the destination's whsec_ signing secret, sent as
//   x-nexora-signature: sha256=<hex>      x-nexora-timestamp: <unix seconds>
function verifyDasenterSignature(secret, timestampHeader, signatureHeader, rawBody) {
  if (!timestampHeader || !signatureHeader) return false;
  var timestamp = Number(timestampHeader);
  if (!isFinite(timestamp)) return false;
  // Reject old requests (replay protection): 5 minutes.
  if (Math.abs(Math.floor(Date.now() / 1000) - timestamp) > 300) return false;
  var expected = 'sha256=' + crypto.createHmac('sha256', secret).update(timestamp + '.' + rawBody).digest('hex');
  var a = Buffer.from(expected);
  var b = Buffer.from(signatureHeader);
  return a.length === b.length && crypto.timingSafeEqual(a, b);
}`;

const SSRF_ERRORS: CheckerError[] = [
  {
    message: 'Destination address is not allowed.',
    meaning: 'The address resolves to a private, loopback, link-local or cloud-metadata range, or is otherwise blocked.',
    fix: [
      'Use a publicly reachable address.',
      'While developing on your own computer, a tunnel (for example a Cloudflare Tunnel or ngrok) gives your local server a public HTTPS address to save in Dasenter.',
    ],
  },
  {
    message: 'Only HTTPS destinations are allowed.',
    meaning: 'In production Dasenter only calls https:// addresses, so requests cannot be read in transit.',
    fix: ['Serve the address over HTTPS (a host such as Vercel, Render or Fly does this for you) and save the https:// URL.'],
  },
  {
    message: 'Could not resolve the destination address.',
    meaning: 'The domain name did not resolve — a typo, or a DNS record that has not spread yet.',
    fix: ['Open the address in a browser to confirm it loads, check the spelling, and wait for a new DNS record to propagate.'],
  },
];

const HTTP_AVAILABILITY_ERROR: CheckerError = {
  message: 'Could not get a real HTTP response on port <port>: <reason>.',
  meaning: 'Dasenter connected but got no real HTTP answer within 7 seconds — nothing is listening, the port is wrong, the connection was refused, or the process on that port is not a web server.',
  fix: ['Make sure your server or website is running and publicly reachable on the port in the saved address.', 'Open the same address in a browser: if the browser cannot load it, Dasenter cannot either.'],
};

const SNIPPET = `<script src="https://app.dasenter.com/sdk/nexora.js"></script>
<script>
  Dasenter.init({
    storeId: "<your store id>",
    publicKey: "<your public key>",
    apiBase: "https://app.dasenter.com"
  });
  Dasenter.trackPageView();
</script>`;

// The page-reading checks (Script, Store ID, Public Key, API Base) read the page
// at the website address saved in Settings. These are the messages when that
// page cannot be read.
const PAGE_FETCH_ERRORS: CheckerError[] = [
  {
    message: 'Add your website address in Settings (Monitoring URL) so Dasenter can look at the page where your SDK snippet is installed, then verify again.',
    meaning: 'No website address is saved for this store, so there is no page to read.',
    fix: ['Open Settings, choose Selected Store, and save the address of the page that has your snippet.'],
  },
  {
    message: 'Your website URL redirects (HTTP <status>). Set the final page address, after the redirect, as your website URL in Settings.',
    meaning: 'Dasenter does not follow redirects (a safety rule).',
    fix: ['Save the final address — the one the browser lands on, for example the https:// and www. version.'],
  },
  {
    message: 'Your website responded with HTTP <status> instead of the page.',
    meaning: 'The saved address returns an error page.',
    fix: ['Open the saved address in a browser, fix the path or the server error, then save the correct address.'],
  },
  {
    message: 'Could not reach your website: <reason>.',
    meaning: 'The page could not be fetched.',
    fix: ['Make sure the site is running and publicly reachable. A file opened straight from your disk (file://) cannot be read — serve it with a local server or host it.'],
  },
];

const KEY_ERRORS: CheckerError[] = [
  { message: 'Dasenter.init() has no publicKey.', meaning: 'publicKey is missing from the init call.', fix: ['Add publicKey: "<your public key>" from the setup page.'] },
  {
    message: 'publicKey isn\'t a plain quoted string in your page, so Dasenter can\'t read it.',
    meaning: 'The key is built from a variable or expression.',
    fix: ['Write it as a plain quoted string. A public key is safe to put in a page.'],
  },
  {
    message:
      'This is a SECRET API key (nx_live_/nx_test_) — never put one in browser code, anyone can read it. Use the public SDK key (nx_public_…) and rotate the secret key you exposed.',
    meaning: 'A secret key was pasted into the page. Anyone who views the page can copy it.',
    fix: ['Replace it with the public key that starts with nx_public_.', 'Generate a new secret key for that integration so the exposed one stops working.'],
  },
  { message: 'publicKey is not a valid public SDK key — it must start with nx_public_.', meaning: 'The value is not a Dasenter public key.', fix: ['Copy the key that starts with nx_public_.'] },
  {
    message: 'This key looks incomplete — it has <n> characters after its prefix, but a genuine Dasenter public key always has exactly 22. Copy the entire key again.',
    meaning: 'The key was cut short when copied.',
    fix: ['Copy the whole key again — a public key is 32 characters including nx_public_.'],
  },
  {
    message: 'The public key in your page is an OLD key that has been replaced. Copy this integration\'s current key.',
    meaning: 'A new key was generated, but the page still has the previous one.',
    fix: ['Copy the current key from the setup page, paste it into the page, save, and refresh the page in your browser.'],
  },
  {
    message: 'The public key in your page is well-formed but doesn\'t match this integration\'s key — check for a typo or a key from a different integration.',
    meaning: 'A valid-looking key, but not this integration\'s.',
    fix: ['Each integration has its own public key. Use the one shown on THIS integration\'s setup page.'],
  },
];

const API_BASE_ERRORS: CheckerError[] = [
  {
    message: 'apiBase isn\'t a plain quoted string in your page, so Dasenter can\'t read it.',
    meaning: 'apiBase is built from a variable.',
    fix: ['Write it as a plain quoted string.'],
  },
  {
    message: 'No apiBase set, and the SDK script was not found at the right address, so the SDK would call the wrong server.',
    meaning: 'Without apiBase the SDK calls the address it was loaded from, and the script is not loaded from this Dasenter server.',
    fix: ['Load the script from this Dasenter server, or set apiBase explicitly.'],
  },
  {
    message: 'apiBase must not end with a slash — the SDK appends "/api/…" directly, so "<value>" would call a broken address. Use exactly <address>.',
    meaning: 'A trailing slash makes double slashes in every request.',
    fix: ['Remove the trailing /.'],
  },
  {
    message: 'The apiBase in your page ("<value>") does not match this Dasenter server (<address>).',
    meaning: 'The page points at a different server (a staging address, a typo).',
    fix: ['Use exactly the API Base URL shown on the setup page.'],
  },
];

const SCRIPT_ERRORS: CheckerError[] = [
  {
    message: 'No <script> tag loading <Dasenter>/sdk/nexora.js was found in the HTML of <page>.',
    meaning: 'The snippet is not in the page\'s own HTML.',
    fix: ['Paste the snippet before </body> on that page.'],
  },
  {
    message: 'Your page loads the SDK from <origin>, but this Dasenter server is <origin>. Copy the script tag from this page again.',
    meaning: 'The script tag points at a different Dasenter address.',
    fix: ['Use exactly the address shown on the setup page (API Base URL).'],
  },
  {
    message: 'No script loads /sdk/nexora.js — the closest tag found points to "<src>". Check the path for a typo.',
    meaning: 'A similar script tag exists, but the path is wrong.',
    fix: ['The path must be exactly /sdk/nexora.js.'],
  },
];

const INIT_NOT_FOUND = 'could not be checked — no Dasenter.init({ … }) call was found in your page\'s HTML. If you call init from a bundled JavaScript file, Dasenter can only see inline scripts.';

// ─────────────────────────────── the four guides ───────────────────────────────

export const guides: ConnectorGuide[] = [
  // ════════════════════════════════ DASENTER WEBHOOKS ════════════════════════════════
  {
    id: 'webhooks',
    label: 'Dasenter Webhooks',
    on: [
      {
        id: 'credential',
        name: 'Credential',
        errors: [
          {
            message: 'This integration has no active credential — it was disconnected or its key was revoked.',
            meaning: 'Every key for this integration has been revoked (Disconnect revokes them all).',
            fix: [
              'Connect the integration again from the store page, or open its setup page and choose Generate new key.',
              'Dasenter asks you to confirm it is really you (password, emailed code or passkey) before it shows the new key.',
              'Put the new key in your backend\'s .env and restart the backend — the old key never works again.',
            ],
          },
        ],
        examples: [],
      },
      {
        id: 'ssrf-safe',
        name: 'SSRF Safe',
        errors: SSRF_ERRORS,
        examples: [],
      },
      {
        id: 'domain-verified',
        name: 'Domain Verified',
        errors: [
          {
            message: 'No domain-verification code is on file for this integration — reconfigure the outbound destination URL to generate one.',
            meaning: 'The destination was saved before codes existed, or it was cleared.',
            fix: ['Clear the destination and save it again to get a fresh code.'],
          },
          {
            message: 'Could not reach /.well-known/dasenter-verify.txt on the destination to confirm domain ownership: <reason>.',
            meaning: 'The request for the proof file could not connect.',
            fix: ['Make sure the backend is running and that this path is not blocked by a firewall or a login wall.'],
          },
          {
            message: '/.well-known/dasenter-verify.txt responded with HTTP <status> — expected the domain-verification code with a 2xx response.',
            meaning: 'The path answers with an error (usually 404 because the route does not exist).',
            fix: ['Add the route below. Redirects are not followed, so serve it directly from the destination\'s own address.'],
          },
          {
            message: '/.well-known/dasenter-verify.txt did not return the expected domain-verification code — the destination has not been set up to prove ownership of this URL yet.',
            meaning: 'The path answers, but its text is not the code on your setup page.',
            fix: ['Copy the code exactly and return only that text. A new code is generated every time you save the URL, so update it after re-saving.'],
          },
        ],
        examples: [
          {
            caption: 'Answer the proof path from your backend',
            language: 'javascript',
            code: `if (req.method === 'GET' && url.pathname === '/.well-known/dasenter-verify.txt') {
  res.writeHead(200, { 'content-type': 'text/plain' });
  res.end(process.env.DASENTER_VERIFY_CODE);   // the code from "Prove you control this destination"
  return;
}`,
          },
        ],
      },
      {
        id: 'store-id-verified',
        name: 'Store ID Verified',
        errors: [
          {
            message: 'Could not reach /.well-known/dasenter-store-id.txt on the destination — this is optional, so this only means it hasn\'t been set up (or isn\'t reachable) yet.',
            meaning: 'The optional file is not there. Nothing is wrong unless you wanted this check to pass.',
            fix: ['Add the route below if you want it.'],
          },
          {
            message: '/.well-known/dasenter-store-id.txt did not return a successful (2xx) response (got HTTP <status>) — this is optional, so this only means it hasn\'t been set up (or isn\'t reachable) yet.',
            meaning: 'The path answers with an error.',
            fix: ['Return 200 with the Store ID as plain text.'],
          },
          {
            message: '/.well-known/dasenter-store-id.txt returned a different Store ID than expected — NEXORA_STORE_ID on your server may be configured incorrectly.',
            meaning: 'Your backend holds another store\'s ID.',
            fix: ['Copy the Store ID from this integration\'s setup page into DASENTER_STORE_ID and restart the backend.'],
          },
        ],
        examples: [
          {
            caption: 'Serve the Store ID as plain text',
            language: 'javascript',
            code: `if (req.method === 'GET' && url.pathname === '/.well-known/dasenter-store-id.txt') {
  res.writeHead(200, { 'content-type': 'text/plain' });
  res.end(process.env.DASENTER_STORE_ID);        // exactly the Store ID, nothing else
  return;
}`,
          },
        ],
      },
      {
        id: 'order-forwarding',
        name: 'Order Forwarding',
        errors: [
          {
            message: 'Could not reach your server to send the verification trigger: <reason>.',
            meaning: 'Dasenter could not deliver the trigger to your destination.',
            fix: ['Make sure the destination is reachable (see Availability) and accepts POST requests.'],
          },
          {
            message: 'Your server responded with HTTP <status> to the verification trigger.',
            meaning: 'Your destination rejected the trigger — often it does not know the event, or the signature check failed.',
            fix: ['Verify the signature, then answer 2xx for the event shown below. Do not return 4xx for an event you do not recognise.'],
          },
          {
            message: 'Your server received the verification trigger but never called back — Order Forwarding must be implemented and working for this integration to connect.',
            meaning: 'The trigger arrived, but no callback with the challenge reached Dasenter.',
            fix: [
              'Handle the order_forwarding.verify event and call POST /api/integrations/verify-order-forwarding-callback with your nx_live_ key and the challenge.',
              'Do it right away — the challenge expires after one minute.',
            ],
          },
          {
            message: 'Your server called back with a valid key, but the Store ID it sent does not match this integration\'s real Store ID.',
            meaning: 'The callback worked, but DASENTER_STORE_ID belongs to a different store.',
            fix: ['Correct DASENTER_STORE_ID and restart the backend.'],
          },
          { message: 'Could not determine the result of the verification attempt.', meaning: 'Dasenter could not read back the outcome.', fix: ['Run Verify Connection again.'] },
        ],
        examples: [
          {
            caption: 'Handle the trigger inside the POST route for your saved URL',
            language: 'javascript',
            code: `// after verifying the signature (see the connect code above):
var message = JSON.parse(req.body);
if (message.event === 'order_forwarding.verify') {
  await fetch(process.env.DASENTER_API_BASE + '/api/integrations/verify-order-forwarding-callback', {
    method: 'POST',
    headers: {
      'content-type': 'application/json',
      authorization: 'Bearer ' + process.env.DASENTER_API_KEY,     // this integration's nx_live_ key
    },
    body: JSON.stringify({ challenge: message.data.challenge, storeId: process.env.DASENTER_STORE_ID }),
  });
  return res.json({ status: 'ok' });
}`,
          },
        ],
      },
      {
        id: 'availability',
        name: 'Availability',
        errors: [HTTP_AVAILABILITY_ERROR],
        examples: [],
      },
      {
        id: 'responds',
        name: 'Responds',
        errors: [
          { message: 'Could not reach the destination: <reason>', meaning: 'The signed request could not be delivered.', fix: ['See Availability.'] },
          {
            message: 'Destination responded with HTTP <status>.',
            meaning: 'The signed GET did not return 2xx.',
            fix: ['Make the saved URL answer GET with 200 and a JSON body (see Valid).', 'If it returns 401, the whsec_ secret in your backend is not the current one — paste the newest secret and restart.'],
          },
          {
            message: 'The destination accepted a request with an invalid webhook signature (HTTP <status>) — Dasenter could not confirm this endpoint is enforcing its configured signature.',
            meaning: 'Your endpoint answers every GET, signed correctly or not. That would let anyone read from it.',
            fix: ['Verify the signature on the GET as well as on the POST, and reject a bad one with 401.'],
          },
          {
            message: 'Destination accepted a validly-signed request (HTTP <status>), but the follow-up signature-enforcement check could not be completed: <reason>.',
            meaning: 'The second (wrong-signature) request did not complete.',
            fix: ['Run Verify Connection again; if it repeats, look in your server log for a crash on a bad signature.'],
          },
        ],
        examples: [
          {
            caption: 'A GET route that checks the signature (over an empty body) and returns products',
            language: 'javascript',
            code: `app.get('/dasenter/products', function (req, res) {
  var valid = verifyDasenterSignature(
    process.env.DASENTER_WEBHOOK_SECRET,
    req.header('x-nexora-timestamp'),
    req.header('x-nexora-signature'),
    ''                                     // a GET has no body, so the signed text is  timestamp + "."
  );
  if (!valid) return res.status(401).json({ error: 'invalid_signature' });
  res.json({ products: listYourProducts() });
});`,
          },
          { caption: 'The signature helper', language: 'javascript', code: SIGNATURE_HELPER },
        ],
      },
      {
        id: 'valid',
        name: 'Valid',
        errors: [
          { message: 'Not checked — no response was received.', meaning: 'Responds failed first, so there was nothing to inspect.', fix: ['Fix Responds first.'] },
          { message: 'Not checked — the response was not a success.', meaning: 'The GET did not return 2xx.', fix: ['Fix Responds first.'] },
          {
            message: 'Destination responded with HTTP 200, but the body did not include a "products" array as the real pull contract requires.',
            meaning: 'You returned JSON, but not in the { "products": [...] } shape.',
            fix: ['Wrap the list: return { products: [...] }. Even an empty catalog must be { "products": [] }.'],
          },
          {
            message: 'Destination responded with HTTP 200, but the body was not valid JSON.',
            meaning: 'The response was HTML, plain text or empty.',
            fix: ['Send a JSON body with the header content-type: application/json.'],
          },
        ],
        examples: [
          {
            caption: 'The exact shape Dasenter expects from a GET',
            language: 'json',
            code: `{
  "products": [
    {
      "sku": "RICE-001",
      "name": "Rice, 10kg Bag",
      "price": 12500,
      "currency": "NGN",
      "quantity": 50,
      "status": "active"
    }
  ]
}`,
          },
        ],
      },
      {
        id: 'supports',
        name: 'Supports',
        errors: [
          {
            message: 'A capability shows as not supported',
            meaning: 'Not expected for this connector — all four are supported. If you see it, refresh the page and verify again.',
            fix: ['Contact support if it persists.'],
          },
        ],
        examples: [
          {
            caption: 'Delete: Dasenter sends  DELETE <origin>/nexora/products/<sku>  (signed over an empty body)',
            language: 'javascript',
            code: `if (req.method === 'DELETE' && url.pathname.indexOf('/nexora/products/') === 0) {
  var sku = decodeURIComponent(url.pathname.slice('/nexora/products/'.length));
  // verify the signature over an empty body first, then:
  removeProduct(sku);                                       // your own code
  res.writeHead(200, { 'content-type': 'application/json' });
  res.end(JSON.stringify({ status: 'ok', sku: sku }));
  return;
}`,
          },
          {
            caption: 'Status: Dasenter POSTs  { event: "order.status_updated", data: { externalId, status } }  to <origin>/nexora/orders/status',
            language: 'javascript',
            code: `if (req.method === 'POST' && url.pathname === '/nexora/orders/status') {
  // verify the signature over rawBody first, then:
  var message = JSON.parse(rawBody);
  updateOrderStatus(message.data.externalId, message.data.status);   // your own code
  res.writeHead(200, { 'content-type': 'application/json' });
  res.end(JSON.stringify({ status: 'ok' }));
  return;
}`,
          },
        ],
      },
    ],
    off: {
      entries: [
        {
          id: 'verify-connection',
          name: 'Verify Connection',
          errors: [
            { message: 'No destination URL and signing secret are saved for this integration.', meaning: 'There is nowhere to send the proof.', fix: ['Save your destination URL on the setup page.'] },
            {
              message: 'Your destination rejected Dasenter\'s signature — the whsec_ signing secret in your backend is not the current one.',
              meaning: 'Your backend holds an old or wrong whsec_ secret. Saving a new URL generates a new secret.',
              fix: ['Paste the newest whsec_ secret into your backend\'s configuration, restart it, then Verify Connection.'],
            },
            {
              message: 'Your destination answered with HTTP <status> — the saved URL doesn\'t look like a webhook endpoint that is running.',
              meaning: 'The saved URL returns 404, 405, 429 or a server error to a signed POST.',
              fix: ['Save the exact path your backend handles product pushes on (for example /nexora/products), not only the site address.'],
            },
            {
              message: 'Your destination accepted a request with a wrong signature — it is not checking the whsec_ signing secret, so Dasenter cannot confirm it has the current one.',
              meaning: 'Your endpoint accepts anything, which proves nothing about your secret.',
              fix: ['Verify the signature on POST and return 401 for a bad one (see Responds in the ON checks).'],
            },
            { message: 'Could not reach the destination: <reason>.', meaning: 'The signed request could not be delivered.', fix: ['Make sure the backend is running and reachable.'] },
            {
              message: 'Your backend has no /nexora/orders endpoint (HTTP <status>), so Dasenter can\'t test its nx_live_ key.',
              meaning: 'Dasenter proves your key by sending a test order to <your site>/nexora/orders, and nothing answers there.',
              fix: ['Serve a POST /nexora/orders endpoint that forwards the order to Dasenter with your key (example below).'],
            },
            {
              message: 'Your backend sent Dasenter a key that is no longer valid — it is still using the old or a wrong nx_live_ key. Paste this integration\'s current key and restart it.',
              meaning: 'The key your backend uses was replaced, or is wrong.',
              fix: ['Copy this integration\'s current key (after the confirm-it-is-you step) into DASENTER_API_KEY and restart the backend.'],
            },
            {
              message: 'Your backend\'s nx_live_ key belongs to a different integration — use the key of THIS Dasenter Webhooks integration.',
              meaning: 'For example your backend holds the Dasenter API key while you verify Webhooks.',
              fix: ['Use the key shown on the Webhooks integration\'s setup page.'],
            },
            { message: 'Your backend couldn\'t complete the key test: <reason>', meaning: 'Your order endpoint failed for another reason.', fix: ['Read your backend\'s log for the failure and fix it.'] },
            { message: 'Your backend did not send its nx_live_ key to Dasenter.', meaning: 'Your order endpoint answered but never called Dasenter.', fix: ['Make the endpoint forward the order to POST /api/orders with your key.'] },
          ],
          examples: [
            {
              caption: 'POST /nexora/orders — receive an order from your storefront and forward it to Dasenter with your key',
              language: 'javascript',
              code: `app.post('/nexora/orders', async function (req, res) {
  var order = JSON.parse(req.body);
  var response = await fetch(process.env.DASENTER_API_BASE + '/api/orders', {
    method: 'POST',
    headers: {
      'content-type': 'application/json',
      authorization: 'Bearer ' + process.env.DASENTER_API_KEY,     // the key of THIS integration
    },
    body: JSON.stringify({
      storeId: process.env.DASENTER_STORE_ID,
      externalId: order.externalId,
      customer: order.customer,
      items: order.items,
      total: order.total,
      currency: order.currency || 'NGN',
    }),
  });
  var body = await response.json();
  if (!response.ok) {
    // pass Dasenter's own message back — Dasenter reads it to explain what is wrong
    return res.status(502).json({ status: 'failed', error: body.error && body.error.message });
  }
  res.json({ status: 'ok' });
});`,
            },
          ],
        },
      ],
    },
  },

  // ══════════════════════════════════ DASENTER API ══════════════════════════════════
  {
    id: 'api',
    label: 'Dasenter API',
    on: [
      {
        id: 'availability',
        name: 'Availability',
        errors: [
          {
            message:
              'custom_api has no outbound endpoint of its own — Availability and Store ID Verified are optional extras that reuse this store\'s Dasenter Webhooks destination, once one is configured on that integration\'s own setup page. Its credential is the real, required thing to verify (see the Credential check above).',
            meaning: 'No Webhooks destination is saved for this store, so there is nothing to reach. This is not a failure of the API.',
            fix: ['Nothing to fix. To have this row run, save your backend\'s URL on the same store\'s Dasenter Webhooks setup page.'],
          },
          HTTP_AVAILABILITY_ERROR,
        ],
        examples: [],
      },
      {
        id: 'store-id-verified',
        name: 'Store ID Verified',
        errors: [
          {
            message:
              'custom_api has no outbound endpoint of its own — Availability and Store ID Verified are optional extras that reuse this store\'s Dasenter Webhooks destination, once one is configured on that integration\'s own setup page. Its credential is the real, required thing to verify (see the Credential check above).',
            meaning: 'No Webhooks destination is saved for this store.',
            fix: ['Nothing to fix unless you want this row: save your backend\'s URL on the store\'s Dasenter Webhooks setup page.'],
          },
          {
            message: 'Could not reach /.well-known/dasenter-store-id.txt on the destination — this is optional, so this only means it hasn\'t been set up (or isn\'t reachable) yet.',
            meaning: 'The optional file is not there.',
            fix: ['Add the route below if you want it.'],
          },
          {
            message: '/.well-known/dasenter-store-id.txt returned a different Store ID than expected — NEXORA_STORE_ID on your server may be configured incorrectly.',
            meaning: 'Your backend holds another store\'s ID.',
            fix: ['Copy the Store ID from the setup page into DASENTER_STORE_ID and restart the backend.'],
          },
        ],
        examples: [
          {
            caption: 'Serve the Store ID as plain text',
            language: 'javascript',
            code: `if (req.method === 'GET' && url.pathname === '/.well-known/dasenter-store-id.txt') {
  res.writeHead(200, { 'content-type': 'text/plain' });
  res.end(process.env.DASENTER_STORE_ID);
  return;
}`,
          },
        ],
      },
      {
        id: 'credential',
        name: 'Credential',
        errors: [
          {
            message: 'This integration has no active credential — it was disconnected or its key was revoked.',
            meaning: 'Every key for this integration has been revoked.',
            fix: ['Choose Generate new key on the setup page (confirm it is you), put the key in your backend\'s .env and restart the backend.'],
          },
          {
            message: 'Cannot perform provider-specific live verification — no credential is available to test right now.',
            meaning: 'There is no active key to test.',
            fix: ['Generate a new key on the setup page and update your backend.'],
          },
          {
            message: 'This key does not belong to this integration.',
            meaning: 'A real key, but issued for a different integration (for example the Webhooks key used where the API key belongs).',
            fix: ['Each integration has its own key. Use the key from the Dasenter API setup page.'],
          },
          {
            message: 'This key is genuinely valid, but no real traffic has been recorded using it yet — Dasenter cannot confirm your backend is actually using it.',
            meaning: 'The key would authenticate, but your backend has not called Dasenter with it yet.',
            fix: ['Make your backend send one real request with the key (for example an order — see the connect code), then verify again.'],
          },
          {
            message: 'No qualifying real traffic has been recorded using this credential since it was created, so Dasenter cannot safely confirm that the existing configuration is still working.',
            meaning: 'Traffic from before the last key change does not count.',
            fix: ['Update your backend with the current key, restart it, send a real request, then verify again.'],
          },
          {
            message:
              'A real request using this integration\'s key was rejected (<time>), more recently than its last success — the key your backend is sending is missing, incomplete, or no longer valid. Check the key in your backend\'s configuration.',
            meaning: 'Your backend is calling Dasenter with a wrong or old key — usually a stale environment variable or a key cut off when copied.',
            fix: [
              'Copy the whole key again (nx_live_ followed by 32 characters, 40 in all).',
              'Restart the process that reads it — environment variables are only read at start-up.',
              'Check for stray quotes, spaces or a newline at the end of the .env line.',
            ],
          },
          {
            message: 'Invalid or revoked API key.',
            meaning: 'The key was sent but Dasenter does not recognise it (replaced, revoked or wrong).',
            fix: ['Use this integration\'s current key.'],
          },
          {
            message: 'Missing or malformed API key.',
            meaning: 'The Authorization header is missing or not in the form  Bearer nx_live_…',
            fix: ['Send  Authorization: Bearer <key>  exactly.'],
          },
          {
            message:
              'This key looks incomplete — it has <n> characters after its prefix, but a genuine Dasenter key always has exactly 32. Double-check you copied the entire key, including its last character.',
            meaning: 'The key was cut short when copied.',
            fix: ['Copy the whole key again.'],
          },
          { message: 'This integration is paused.', meaning: 'The integration is paused, so requests are refused.', fix: ['Resume it from the store page.'] },
        ],
        examples: [
          {
            caption: 'The request that makes it pass: one real, authenticated call from your backend',
            language: 'javascript',
            code: `// in your backend, after loading DASENTER_API_KEY from .env:
await sendOrder(someRealOrder);      // the sendOrder function from the connect code above
// The Credential check then reports:
// "Real authenticated traffic was recorded using the current credential after it was created (last seen <time>)."`,
          },
        ],
      },
    ],
    off: {
      entries: [
        {
          id: 'verify-connection',
          name: 'Verify Connection',
          errors: [
            {
              message: 'Dasenter doesn\'t know where your backend is yet — save the destination URL on this store\'s Dasenter Webhooks setup first.',
              meaning: 'There is no Webhooks destination to locate your backend.',
              fix: ['Save your backend\'s URL on the Dasenter Webhooks setup page of the same store.'],
            },
            {
              message: 'Your backend has no /nexora/orders endpoint (HTTP <status>), so Dasenter can\'t test its nx_live_ key.',
              meaning: 'Nothing answers on <your site>/nexora/orders.',
              fix: ['Serve a POST /nexora/orders endpoint that forwards the order to Dasenter with your key (example below).'],
            },
            {
              message: 'Your backend sent Dasenter a key that is no longer valid — it is still using an old or wrong nx_live_ key. Paste this Dasenter API integration\'s current key and restart it.',
              meaning: 'The API key in your backend was replaced.',
              fix: ['Put this integration\'s current key in DASENTER_API_KEY and restart the backend.'],
            },
            {
              message: 'Your backend\'s nx_live_ key belongs to a different integration — use the key of THIS Dasenter API integration.',
              meaning: 'Your backend holds the Webhooks key (each integration has its own).',
              fix: ['Use the key from the Dasenter API integration\'s setup page.'],
            },
            { message: 'Could not reach your backend\'s order endpoint: <reason>.', meaning: 'The test order could not be delivered.', fix: ['Make sure your backend is running and reachable.'] },
            { message: 'Your backend did not send its nx_live_ key to Dasenter.', meaning: 'Your order endpoint answered but never called Dasenter.', fix: ['Forward the order to POST /api/orders with your key.'] },
          ],
          examples: [
            {
              caption: 'POST /nexora/orders — receive an order and forward it to Dasenter with the API key',
              language: 'javascript',
              code: `app.post('/nexora/orders', async function (req, res) {
  var order = JSON.parse(req.body);
  var response = await fetch(process.env.DASENTER_API_BASE + '/api/orders', {
    method: 'POST',
    headers: {
      'content-type': 'application/json',
      authorization: 'Bearer ' + process.env.DASENTER_API_KEY,   // the Dasenter API integration's key
    },
    body: JSON.stringify({
      storeId: process.env.DASENTER_STORE_ID,
      externalId: order.externalId,
      customer: order.customer,
      items: order.items,
      total: order.total,
    }),
  });
  var body = await response.json();
  if (!response.ok) return res.status(502).json({ status: 'failed', error: body.error && body.error.message });
  res.json({ status: 'ok' });
});`,
            },
          ],
        },
      ],
    },
  },

  // ════════════════════════════════════ JAVASCRIPT SDK ════════════════════════════════════
  {
    id: 'js-sdk',
    label: 'JavaScript SDK',
    on: [
      {
        id: 'script',
        name: 'Script',
        errors: [...PAGE_FETCH_ERRORS, ...SCRIPT_ERRORS],
        examples: [{ caption: 'The snippet', language: 'html', code: SNIPPET }],
      },
      {
        id: 'store-id-verified',
        name: 'Store ID Verified',
        errors: [
          { message: 'Store ID ' + INIT_NOT_FOUND, meaning: 'The init call is not written directly in the page\'s HTML.', fix: ['Put the Dasenter.init({ ... }) block inline in the page, as in the snippet.'] },
          { message: 'Dasenter.init() has no storeId.', meaning: 'storeId is missing.', fix: ['Add storeId: "<your store id>".'] },
          {
            message: 'storeId isn\'t a plain quoted string in your page, so Dasenter can\'t read it.',
            meaning: 'It is built from a variable or expression.',
            fix: ['Write it as a plain quoted string.'],
          },
          {
            message: 'The storeId in your page ("<value>") does not match this store\'s ID.',
            meaning: 'The page carries another store\'s ID, or has a typo.',
            fix: ['Copy the Store ID from this integration\'s setup page.'],
          },
        ],
        examples: [
          {
            caption: 'Correct',
            language: 'javascript',
            code: `Dasenter.init({
  storeId: "<your store id>",        // this store's ID, as a plain string
  publicKey: "<your public key>",
  apiBase: "https://app.dasenter.com"
});`,
          },
        ],
      },
      {
        id: 'public-key',
        name: 'Public Key',
        errors: [{ message: 'Public key ' + INIT_NOT_FOUND, meaning: 'The init call is not written directly in the page\'s HTML.', fix: ['Put the Dasenter.init block inline in the page.'] }, ...KEY_ERRORS],
        examples: [
          {
            caption: 'A public key is 32 characters: nx_public_ followed by 22',
            language: 'javascript',
            code: `publicKey: "nx_public_<22 characters from your setup page>"`,
          },
        ],
      },
      {
        id: 'api-base',
        name: 'API Base',
        errors: API_BASE_ERRORS,
        examples: [
          {
            caption: 'Right and wrong',
            language: 'javascript',
            code: `apiBase: "https://app.dasenter.com"    // correct
apiBase: "https://app.dasenter.com/"   // wrong: trailing slash
apiBase: "http://localhost:3000"    // wrong: a different server`,
          },
        ],
      },
      {
        id: 'error-reporting',
        name: 'Error Reporting',
        errors: [
          { message: 'Error reporting rejected the key from your page: <message>', meaning: 'Dasenter refused the key (revoked or wrong).', fix: ['Fix the Public Key check first, then verify again.'] },
          { message: 'Error reporting rejected the test: <message>', meaning: 'The request failed Dasenter\'s validation.', fix: ['Verify again; if it repeats, contact support with the message.'] },
          { message: 'Error reporting responded with HTTP <status> instead of accepting the test.', meaning: 'An unexpected answer from Dasenter.', fix: ['Make sure the Dasenter server is running, then verify again.'] },
          {
            message: 'Could not send the test to <apiBase>: <reason>   /   Could not reach <address>: <reason>.',
            meaning: 'Dasenter could not deliver the test to its own address (the API Base in your page).',
            fix: ['Make sure apiBase is the address of this running Dasenter server.'],
          },
        ],
        examples: [],
      },
    ],
    off: {
      entries: [
        {
          id: 'verify-connection',
          name: 'Verify Connection',
          errors: [
            {
              message: 'Failed to connect',
              meaning: 'No real request from a page with your snippet has reached Dasenter since the current key was created — the snippet is not on a page that has loaded, or it still has an old key.',
              fix: [
                'Put the snippet, with this integration\'s current public key, on the page and load that page once in a real browser tab.',
                'If you generated a new key, paste it into the page and reload — traffic sent with the old key does not count.',
                'Then click Verify Connection again.',
              ],
            },
          ],
          examples: [{ caption: 'The snippet that must run in a real browser', language: 'html', code: SNIPPET }],
        },
      ],
    },
  },

  // ════════════════════════════════════ FRONTEND SDK ════════════════════════════════════
  {
    id: 'frontend-sdk',
    label: 'Frontend SDK',
    on: [
      {
        id: 'credential',
        name: 'Credential',
        errors: [
          {
            message: 'This integration has no active credential — it was disconnected or its key was revoked.',
            meaning: 'Every key for this integration has been revoked (Disconnect revokes them all).',
            fix: [
              'Connect the Frontend SDK again from the store page, or choose Generate new key on its setup page (Dasenter asks you to confirm it is you first).',
              'Paste the new public key into your page\'s Dasenter.init and reload.',
            ],
          },
        ],
        examples: [],
      },
      {
        id: 'ssrf-safe',
        name: 'SSRF Safe',
        errors: SSRF_ERRORS,
        examples: [],
      },
      {
        id: 'availability',
        name: 'Availability',
        errors: [
          {
            message: HTTP_AVAILABILITY_ERROR.message,
            meaning: 'Dasenter could not get a real HTTP answer from the website address saved in Settings within 7 seconds — the site is not published, the address is wrong, or it is not reachable from the internet.',
            fix: [
              'Publish your site (any static host works), or while developing serve its folder with a static server such as the VS Code "Live Server" extension.',
              'Open the website address in a browser: if the browser cannot load your page, Dasenter cannot either.',
              'In Dasenter, open Settings, choose Selected Store, and save exactly the address that loads your page.',
              'Run Verify Connection again.',
            ],
          },
        ],
        examples: [],
      },
      {
        id: 'domain-verified',
        name: 'Domain Verified',
        errors: [
          {
            message: 'Could not reach /.well-known/dasenter-verify.txt on your website to confirm domain ownership: <reason>.',
            meaning: 'The request for the proof file could not connect.',
            fix: ['Make sure the site is published and reachable.'],
          },
          {
            message: '/.well-known/dasenter-verify.txt responded with HTTP <status> — expected the domain-verification code with a 2xx response.',
            meaning: 'The file is not there (usually HTTP 404) or errors.',
            fix: ['Create the file .well-known/dasenter-verify.txt in your site\'s root folder and publish it. Redirects are not followed, so it must load directly.'],
          },
          {
            message: '/.well-known/dasenter-verify.txt did not return the expected domain-verification code — your website has not been set up to prove ownership of this URL yet.',
            meaning: 'The file exists, but its text is not the code on your setup page.',
            fix: ['Paste only the code — no quotes, no extra words — and publish again.'],
          },
        ],
        examples: [
          {
            caption: 'The file — the whole file is just the code',
            language: 'bash',
            code: `# file: .well-known/dasenter-verify.txt
dvcode_<the code from "Prove you control this website">`,
          },
        ],
      },
      {
        id: 'script',
        name: 'Script',
        errors: [...PAGE_FETCH_ERRORS, ...SCRIPT_ERRORS],
        examples: [{ caption: 'The snippet, then your own file', language: 'html', code: SNIPPET + `\n<script src="app.js"></script>` }],
      },
      {
        id: 'store-id',
        name: 'Store ID',
        errors: [
          { message: 'Store ID ' + INIT_NOT_FOUND, meaning: 'The init call is not written directly in the page\'s HTML (for example it lives in a bundled or external file).', fix: ['Write the Dasenter.init({ ... }) block inline in the HTML page. Your own app.js can then use Dasenter freely.'] },
          { message: 'Dasenter.init() has no storeId.', meaning: 'storeId is missing.', fix: ['Add storeId: "<your store id>".'] },
          { message: 'storeId isn\'t a plain quoted string in your page, so Dasenter can\'t read it.', meaning: 'It is built from a variable.', fix: ['Write it as a plain quoted string.'] },
          {
            message: 'The storeId in your page ("<value>") does not match this store\'s ID.',
            meaning: 'The page carries another store\'s ID, or has a typo.',
            fix: ['Copy the Store ID from this integration\'s setup page.'],
          },
        ],
        examples: [{ caption: 'Correct', language: 'javascript', code: `Dasenter.init({ storeId: "<your store id>", publicKey: "<your public key>", apiBase: "https://app.dasenter.com" });` }],
      },
      {
        id: 'public-key',
        name: 'Public Key',
        errors: [{ message: 'Public key ' + INIT_NOT_FOUND, meaning: 'The init call is not written directly in the page\'s HTML.', fix: ['Write the Dasenter.init block inline in the HTML page.'] }, ...KEY_ERRORS],
        examples: [
          { caption: 'A public key is 32 characters: nx_public_ followed by 22', language: 'javascript', code: `publicKey: "nx_public_<22 characters from your setup page>"` },
        ],
      },
      {
        id: 'api-base',
        name: 'API Base',
        errors: API_BASE_ERRORS,
        examples: [
          {
            caption: 'Right and wrong',
            language: 'javascript',
            code: `apiBase: "https://app.dasenter.com"    // correct
apiBase: "https://app.dasenter.com/"   // wrong: trailing slash
apiBase: "http://localhost:3000"    // wrong: a different server`,
          },
        ],
      },
      {
        id: 'product-reporting',
        name: 'Product Reporting',
        errors: [
          { message: 'Product reporting rejected the key from your page: <message>', meaning: 'The key was refused.', fix: ['Fix the Public Key check first — it must be this Frontend SDK integration\'s current key.'] },
          { message: 'Product reporting rejected the test: <message>', meaning: 'The report failed validation.', fix: ['Verify again; if it repeats, contact support with the message.'] },
          { message: 'Product reporting responded with HTTP <status> instead of accepting the test.', meaning: 'An unexpected answer from Dasenter.', fix: ['Make sure the Dasenter server is running, then verify again.'] },
        ],
        examples: [
          {
            caption: 'Report a product from your own JavaScript file',
            language: 'javascript',
            code: `// runs after Dasenter.init(...) has run in your page
Dasenter.trackProduct({
  sku: "RICE-001",
  name: "Rice, 10kg Bag",
  price: 12500,
  currency: "NGN",
  imageUrl: "https://yourstore.com/img/rice.jpg"
});
// Reported products appear under "Detected from your website" on the Products page, for you to review.`,
          },
        ],
      },
      {
        id: 'product-pull',
        name: 'Product Pull',
        errors: [
          { message: 'Product pull rejected the key from your page: <message>', meaning: 'The key was refused.', fix: ['Fix the Public Key check first.'] },
          { message: 'Product pull rejected the test: <message>', meaning: 'The request failed validation.', fix: ['Verify again; if it repeats, contact support.'] },
          { message: 'Product pull responded with HTTP <status> instead of accepting the test.', meaning: 'An unexpected answer from Dasenter, for example a rate limit.', fix: ['Wait a minute and verify again.'] },
        ],
        examples: [
          {
            caption: 'Show your catalog from your own app.js',
            language: 'javascript',
            code: `Dasenter.getProducts().then(function (products) {
  // each product: { id, sku, name, price, currency, imageUrl, quantity }
  console.log(products.length + ' products');
});`,
          },
        ],
      },
      {
        id: 'supports',
        name: 'Supports',
        errors: [
          {
            message: 'Push, Pull and Delete show as not supported',
            meaning: 'Expected. A static site has nothing that can receive a push or answer a pull from Dasenter.',
            fix: ['Nothing to fix. Use Dasenter.trackProduct() and Dasenter.getProducts() (see the Product rows above).'],
          },
        ],
        examples: [
          {
            caption: 'Status: show a customer their order\'s status (the order id is the one Dasenter Checkout gave them)',
            language: 'javascript',
            code: `fetch('https://app.dasenter.com/api/checkout/<your store id>/orders/' + encodeURIComponent(orderId))
  .then(function (r) { return r.json(); })
  .then(function (body) {
    // body.data: { storeName, externalId, status, total, currency, deliveryAddress, createdAt, items }
    document.getElementById('status').textContent = body.data ? body.data.status : 'Order not found';
  });`,
          },
        ],
      },
      {
        id: 'error-reporting',
        name: 'Error Reporting',
        errors: [
          { message: 'Error reporting rejected the key from your page: <message>', meaning: 'Dasenter refused the key.', fix: ['Fix the Public Key check first, then verify again.'] },
          { message: 'Error reporting rejected the test: <message>', meaning: 'The request failed validation.', fix: ['Verify again; if it repeats, contact support with the message.'] },
          { message: 'Error reporting responded with HTTP <status> instead of accepting the test.', meaning: 'An unexpected answer from Dasenter.', fix: ['Make sure the Dasenter server is running, then verify again.'] },
          {
            message:
              'Your page sets autoCapture: false, so errors on your site are never reported to Dasenter automatically — Dasenter\'s test would pass, but real visitors\' errors would not. Remove autoCapture: false (or set it to true).',
            meaning: 'You turned automatic error capture off, so real visitors\' errors would never reach Dasenter.',
            fix: ['Delete autoCapture: false from Dasenter.init, or set it to true.'],
          },
        ],
        examples: [
          {
            caption: 'Leave automatic capture on (the default)',
            language: 'javascript',
            code: `Dasenter.init({
  storeId: "<your store id>",
  publicKey: "<your public key>",
  apiBase: "https://app.dasenter.com"
  // autoCapture: false   <- remove this line; it stops error reporting
});`,
          },
        ],
      },
    ],
    off: {
      entries: [
        {
          id: 'verify-connection',
          name: 'Verify Connection',
          errors: [
            {
              message: 'Dasenter Checkout can\'t take orders for this store: <message>',
              meaning: 'The store is set up for Dasenter Checkout but cannot take an order right now.',
              fix: ['Fix the reason given in the message (for example the store is not set up for Dasenter Checkout).'],
            },
            {
              message: 'Dasenter doesn\'t know where your website is yet — add your website address in Settings first, so it can check your site\'s own JavaScript.',
              meaning: 'No website address is saved.',
              fix: ['Save the address of your page in Settings under Selected Store.'],
            },
            ...PAGE_FETCH_ERRORS.slice(1),
            {
              message: 'Script, Store ID, Public Key and API Base messages',
              meaning: 'The same messages as the matching checks in the ON list above; the first one that fails is shown.',
              fix: ['Fix it as described under that check in this Frontend SDK guide.'],
            },
            {
              message: 'Dasenter couldn\'t read the public key from your page, so it can\'t test it.',
              meaning: 'The key in the page is not a plain readable string.',
              fix: ['Write publicKey as a plain quoted string in an inline script.'],
            },
            {
              message:
                'Your site loads no JavaScript file of its own. A Frontend SDK site needs its own .js file that reports and shows your products with the SDK (Dasenter.trackProduct / Dasenter.getProducts) — a page with only the snippet is a JavaScript SDK setup.',
              meaning: 'The page loads only the Dasenter SDK and no script from your own site.',
              fix: ['Add your own .js file to the site and load it after the snippet (example below).'],
            },
            {
              message: 'Your page loads <file>, but Dasenter could not read it: <reason>',
              meaning: 'The .js file your page references cannot be fetched.',
              fix: ['Check the path in the script tag and that the file is published.'],
            },
            {
              message: 'Product reporting and Product pull messages',
              meaning: 'The same messages as Product > Reporting and Product > Pull in the ON list above.',
              fix: ['Fix them as described under those checks in this Frontend SDK guide.'],
            },
          ],
          examples: [
            {
              caption: 'index.html — the snippet, then your own file',
              language: 'html',
              code: `<ul id="products"></ul>

` + SNIPPET + `
<script src="app.js"></script>`,
            },
            {
              caption: 'app.js — your own code',
              language: 'javascript',
              code: `Dasenter.getProducts().then(function (products) {
  var list = document.getElementById('products');
  products.forEach(function (p) {
    var item = document.createElement('li');
    item.textContent = p.name + ' — ' + p.currency + ' ' + p.price;
    list.appendChild(item);
  });
});`,
            },
          ],
        },
      ],
    },
  },
];

export const CONNECTORS = guides.map((g) => ({ id: g.id, label: g.label }));

/** Every page anchor: <connector>-<check id>. */
export const ALL_ENTRY_IDS = guides.flatMap((g) => [...g.on, ...g.off.entries].map((e) => `${g.id}-${e.id}`));
