// The Files page: folders of real files a store can download, fill in and use to
// test a Dasenter connection. Each folder is one connector in one mode:
//   - Dasenter (the Dasenter API, the JavaScript SDK and Dasenter Webhooks, which
//     connect to one website as a single connection), Verified Reconnect ON and OFF
//   - Frontend SDK (a static site with no backend), Verified Reconnect ON and OFF
//
// A file marked `hidden` is not shown on the page; it is only inside the downloaded
// .zip (the small style.css in every folder).
//
// Dasenter reads the Dasenter.init({ ... }) block from the page itself, so every value
// in it must stay a plain quoted string. Code uses string concatenation, never
// template literals, so this file never has to escape a dollar-brace. The names that
// start with x-nexora- or /sdk/nexora.js are the ones the Dasenter
// server itself calls and sends, so they must stay exactly as written.

export interface FolderFile {
  /** Path inside the folder, e.g. ".well-known/dasenter-verify.txt". */
  path: string;
  language: string;
  content: string;
  /** Not shown on the page — only inside the downloaded folder. */
  hidden?: boolean;
}

export interface FileFolder {
  id: string;
  name: string;
  files: FolderFile[];
}

// ───────────────────────────── the small CSS file (hidden) ─────────────────────────────

const STYLE_CSS = `body {
  font-family: system-ui, sans-serif;
  max-width: 640px;
  margin: 2rem auto;
  padding: 0 1rem;
  color: #1a1a1a;
}

h1 {
  font-size: 1.5rem;
}

/* The product cards. Change any value here and reload the page. */
#products {
  list-style: none;
  padding: 0;
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(180px, 1fr));
  gap: 1rem;
}

#products li {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  padding: 0.75rem;
  border: 1px solid #e4e4e7;
  border-radius: 12px;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.08);
}

#products img {
  width: 100%;
  height: 140px;
  object-fit: cover;
  border-radius: 8px;
  background: #e4e4e7;
}

#products h3 {
  margin: 0;
  font-size: 1rem;
}

#products .price {
  margin: 0;
  color: #52525b;
}

#products a,
button {
  background: #111;
  color: #fff;
  text-align: center;
  text-decoration: none;
  padding: 0.5rem 1rem;
  border: 0;
  border-radius: 6px;
  cursor: pointer;
}

#products a:hover,
button:hover {
  background: #333;
}

/* The menu, the cart and the orders. */
nav {
  display: flex;
  gap: 1rem;
  margin-bottom: 1.5rem;
}

nav a {
  color: #111;
  font-weight: 600;
}

#cart,
#orders {
  list-style: none;
  padding: 0;
}

#cart li,
#orders li {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.75rem;
  padding: 0.75rem;
  margin-bottom: 0.5rem;
  border: 1px solid #e4e4e7;
  border-radius: 12px;
}

#orders li {
  flex-direction: column;
  align-items: flex-start;
  gap: 0.25rem;
}

#orders h3,
#orders p {
  margin: 0;
}

input {
  padding: 0.5rem;
  border: 1px solid #d4d4d8;
  border-radius: 6px;
  margin-right: 0.5rem;
}
`;

// ───────────────────────────── Frontend SDK ─────────────────────────────

const FRONTEND_INDEX_HTML = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>My Store</title>
<link rel="stylesheet" href="style.css" />
</head>
<body>
  <h1>My Store</h1>
  <ul id="products"></ul>

  <!-- 1. The Dasenter snippet.
       Replace the values below with the ones on your Frontend SDK setup page in the Dasenter dashboard.
       Dasenter reads this block from the page, so keep every value a plain quoted string.
       The script address and apiBase are the address of your Dasenter server. -->
  <script src="https://app.dasenter.com/sdk/nexora.js"></script>
  <script>
    Dasenter.init({
      storeId: "PASTE_YOUR_STORE_ID",
      publicKey: "PASTE_YOUR_PUBLIC_KEY",
      apiBase: "https://app.dasenter.com"
    });
    Dasenter.trackPageView();
  </script>

  <!-- 2. Your own JavaScript file. A Frontend SDK site needs one: it shows your products and links to checkout. -->
  <script src="app.js"></script>
</body>
</html>
`;

const FRONTEND_APP_JS = `// app.js — your own code for the Frontend SDK.
// It is loaded after the Dasenter snippet in index.html, so Dasenter is already set up here.

// Must be the same Store ID you put in index.html.
var STORE_ID = 'PASTE_YOUR_STORE_ID';

// Your Dasenter server's address, taken from the SDK script tag in index.html so you only set it once, there.
var DASENTER = new URL(document.querySelector('script[src$="/sdk/nexora.js"]').src).origin;

// Optional: report a product this page shows. It goes to "Detected from your website" on the Products page
// for you to review — it never changes your real catalog by itself. Uncomment to try it.
// Dasenter.trackProduct({ sku: 'DEMO-001', name: 'Demo product', price: 1000, currency: 'NGN' });

// Show your real catalog from Dasenter, each product with its image and an Order button.
Dasenter.getProducts().then(function (products) {
  // each product: { id, sku, name, price, currency, imageUrl, quantity }
  var list = document.getElementById('products');

  if (!products.length) {
    list.innerHTML = '<li>No products yet.</li>';
    return;
  }

  products.forEach(function (p) {
    var item = document.createElement('li');

    var img = document.createElement('img');
    img.alt = p.name;
    img.width = 64;
    img.height = 64;
    if (p.imageUrl) img.src = p.imageUrl;

    var info = document.createElement('span');
    info.textContent = ' ' + p.name + ' — ' + p.currency + ' ' + p.price + ' ';

    // Dasenter Checkout takes the order for you — a plain link, no server and no key on your site.
    var order = document.createElement('a');
    order.textContent = 'Order';
    order.href = DASENTER + '/checkout/' + STORE_ID + '?sku=' + encodeURIComponent(p.sku) + '&quantity=1';
    order.target = '_blank';

    item.appendChild(img);
    item.appendChild(info);
    item.appendChild(order);
    list.appendChild(item);
  });
});
`;

const FRONTEND_PROOF = `PASTE_THE_CODE_FROM_PROVE_YOU_CONTROL_THIS_WEBSITE
`;

// ───────────────────────────── Dasenter (API + JavaScript SDK + Webhooks) ─────────────────────────────

const DASENTER_PACKAGE_JSON = `{
  "name": "dasenter-connection",
  "version": "1.0.0",
  "private": true,
  "scripts": {
    "start": "node server.js"
  }
}
`;

const DASENTER_INDEX_HTML = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>My Store</title>
<link rel="stylesheet" href="style.css" />
</head>
<body>
  <h1>My Store</h1>
  <nav>
    <a href="index.html">Home</a>
    <a href="cart.html">Cart (<span id="cart-count">0</span>)</a>
    <a href="orders.html">Orders</a>
  </nav>

  <ul id="products"></ul>

  <!-- The JavaScript SDK snippet.
       Replace the values below with the ones on your JavaScript SDK setup page in the Dasenter dashboard.
       Dasenter reads this block from the page, so keep every value a plain quoted string.
       The script address and apiBase are the address of your Dasenter server. -->
  <script src="https://app.dasenter.com/sdk/nexora.js"></script>
  <script>
    Dasenter.init({
      storeId: "PASTE_YOUR_STORE_ID",
      publicKey: "PASTE_YOUR_JAVASCRIPT_SDK_PUBLIC_KEY",
      apiBase: "https://app.dasenter.com"
    });
    Dasenter.trackPageView();
  </script>

  <script src="store.js"></script>
  <script>
    // Show the products Dasenter pushed to server.js. One card per product.
    fetch(SERVER + "/dasenter/store-products")
      .then(function (r) { return r.json(); })
      .then(function (body) {
        var list = document.getElementById("products");
        if (!body.products.length) list.textContent = "No products yet. Push some from Dasenter.";
        body.products.forEach(function (p) {
          var card = document.createElement("li");

          // The picture. Dasenter pushes the pictures as a list: p.images = ["https://...", ...]. Show the first one.
          var picture = p.images && p.images[0];
          if (picture) {
            var img = document.createElement("img");
            img.src = picture;
            img.alt = p.name;
            card.appendChild(img);
          }

          // The name and the price.
          var name = document.createElement("h3");
          name.textContent = p.name;
          card.appendChild(name);
          var price = document.createElement("p");
          price.className = "price";
          price.textContent = p.price + " " + (p.currency || "");
          card.appendChild(price);

          // A button. To add another button, copy these lines and change the text and what happens on click.
          var add = document.createElement("button");
          add.textContent = "Add to cart";
          add.onclick = function () {
            addToCart(p);
            add.textContent = "Added";
            setTimeout(function () { add.textContent = "Add to cart"; }, 1000);
          };
          card.appendChild(add);

          list.appendChild(card);
        });
      });
  </script>
</body>
</html>
`;

const DASENTER_CART_HTML = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>Cart - My Store</title>
<link rel="stylesheet" href="style.css" />
</head>
<body>
  <h1>My Store</h1>
  <nav>
    <a href="index.html">Home</a>
    <a href="cart.html">Cart (<span id="cart-count">0</span>)</a>
    <a href="orders.html">Orders</a>
  </nav>

  <h2>Your cart</h2>
  <ul id="cart"></ul>
  <p id="total"></p>

  <form id="checkout" hidden>
    <input id="customer-name" placeholder="Your name" required />
    <button type="submit">Place order</button>
  </form>
  <p id="message"></p>

  <script src="store.js"></script>
  <script>
    var list = document.getElementById("cart");
    var form = document.getElementById("checkout");
    var message = document.getElementById("message");

    // Draw the cart. Called again after every change.
    function draw() {
      var cart = getCart();
      list.textContent = "";
      var total = 0;
      cart.forEach(function (line) {
        total += line.price * line.quantity;
        var row = document.createElement("li");
        var text = document.createElement("span");
        text.textContent = line.name + " x " + line.quantity + " = " + line.price * line.quantity + " " + (line.currency || "");
        row.appendChild(text);
        var remove = document.createElement("button");
        remove.textContent = "Remove";
        remove.onclick = function () { saveCart(getCart().filter(function (l) { return l.sku !== line.sku; })); draw(); };
        row.appendChild(remove);
        list.appendChild(row);
      });
      document.getElementById("total").textContent = cart.length ? "Total: " + total + " " + (cart[0].currency || "") : "Your cart is empty.";
      form.hidden = !cart.length;
    }
    draw();

    // Place the order: send it to server.js, which forwards it to Dasenter with your Dasenter API key.
    form.onsubmit = function (event) {
      event.preventDefault();
      var cart = getCart();
      var total = cart.reduce(function (sum, l) { return sum + l.price * l.quantity; }, 0);
      var order = {
        externalId: "WEB-" + Date.now(),
        customer: { name: document.getElementById("customer-name").value },
        items: cart.map(function (l) { return { sku: l.sku, name: l.name, quantity: l.quantity, price: l.price }; }),
        total: total,
        currency: cart[0].currency || "NGN"
      };
      message.textContent = "Sending your order...";
      fetch(SERVER + "/dasenter/orders", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(order)
      })
        .then(function (r) { return r.json(); })
        .then(function (body) {
          if (body.status !== "ok") { message.textContent = "Could not place the order: " + body.error; return; }
          var orders = getOrders();
          orders.unshift({ id: order.externalId, date: new Date().toLocaleString(), total: total, currency: order.currency, items: order.items });
          saveOrders(orders);
          saveCart([]);
          window.location.href = "orders.html";
        })
        .catch(function () { message.textContent = "Could not reach server.js. Is it running?"; });
    };
  </script>
</body>
</html>
`;

const DASENTER_ORDERS_HTML = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>Orders - My Store</title>
<link rel="stylesheet" href="style.css" />
</head>
<body>
  <h1>My Store</h1>
  <nav>
    <a href="index.html">Home</a>
    <a href="cart.html">Cart (<span id="cart-count">0</span>)</a>
    <a href="orders.html">Orders</a>
  </nav>

  <h2>Your orders</h2>
  <ul id="orders"></ul>

  <script src="store.js"></script>
  <script>
    var list = document.getElementById("orders");
    var orders = getOrders();
    if (!orders.length) list.textContent = "No orders yet.";

    // Dasenter tells server.js each order's status when it changes. Ask server.js for what it has heard.
    fetch(SERVER + "/dasenter/order-statuses")
      .then(function (r) { return r.json(); })
      .catch(function () { return {}; })
      .then(function (statuses) {
        orders.forEach(function (order) {
          var row = document.createElement("li");
          var title = document.createElement("h3");
          title.textContent = order.id + " - " + (statuses[order.id] || "sent to Dasenter");
          row.appendChild(title);
          var items = document.createElement("p");
          items.textContent = order.items.map(function (i) { return i.name + " x " + i.quantity; }).join(", ");
          row.appendChild(items);
          var total = document.createElement("p");
          total.className = "price";
          total.textContent = order.date + " - Total: " + order.total + " " + (order.currency || "");
          row.appendChild(total);
          list.appendChild(row);
        });
      });
  </script>
</body>
</html>
`;

const DASENTER_STORE_JS = `// store.js — the code all three pages share: where the server is, the cart, and the list of your orders.
// The cart and the orders are kept in this browser (localStorage), so they survive a page reload.

// The address of server.js (the PORT in .env). It is written out so the pages also work when they are opened
// from another address, such as VS Code Live Server.
var SERVER = "http://localhost:4003";

function readList(key) {
  try { return JSON.parse(localStorage.getItem(key)) || []; } catch (e) { return []; }
}

// ---- the cart: a list of { sku, name, price, currency, quantity } ----
function getCart() { return readList("dasenter_cart"); }
function saveCart(cart) {
  localStorage.setItem("dasenter_cart", JSON.stringify(cart));
  showCartCount();
}
function addToCart(product) {
  var cart = getCart();
  var line = cart.filter(function (l) { return l.sku === product.sku; })[0];
  if (line) { line.quantity += 1; }
  else { cart.push({ sku: product.sku, name: product.name, price: product.price, currency: product.currency, quantity: 1 }); }
  saveCart(cart);
}

// ---- your orders: a list of { id, date, total, currency, items } ----
function getOrders() { return readList("dasenter_orders"); }
function saveOrders(orders) { localStorage.setItem("dasenter_orders", JSON.stringify(orders)); }

// The "Cart (2)" number in the menu.
function showCartCount() {
  var count = getCart().reduce(function (sum, l) { return sum + l.quantity; }, 0);
  var el = document.getElementById("cart-count");
  if (el) el.textContent = count;
}
showCartCount();
`;

const SERVER_HELPERS = `'use strict';

var http = require('http');
var crypto = require('crypto');
var fs = require('fs');
var path = require('path');

// ---- settings from .env (read once, when the server starts — restart it after any change) ----
function loadEnv(file) {
  if (!fs.existsSync(file)) return;
  fs.readFileSync(file, 'utf8').split('\\n').forEach(function (line) {
    var m = /^([A-Za-z_][A-Za-z0-9_]*)=(.*)$/.exec(line.trim());
    if (m && !(m[1] in process.env)) process.env[m[1]] = m[2].replace(/^["']|["']$/g, '');
  });
}
loadEnv(path.join(__dirname, '.env'));

var PORT = Number(process.env.PORT) || 4003;
var DASENTER = (process.env.DASENTER_API_BASE || 'https://app.dasenter.com').replace(/\\/$/, '');
var STORE_ID = process.env.DASENTER_STORE_ID;
var API_KEY = process.env.DASENTER_API_KEY;               // nx_live_ key of the Dasenter API integration
var WEBHOOK_KEY = process.env.DASENTER_WEBHOOK_KEY;       // nx_live_ key of the Dasenter Webhooks integration
var WEBHOOK_SECRET = process.env.DASENTER_WEBHOOK_SECRET; // whsec_ secret shown when you saved the destination URL

// ---- Dasenter signs every request it sends here: HMAC-SHA256 of  timestamp + "." + rawBody ----
function verifySignature(timestampHeader, signatureHeader, rawBody) {
  if (!WEBHOOK_SECRET || !timestampHeader || !signatureHeader) return false;
  var timestamp = Number(timestampHeader);
  if (!isFinite(timestamp)) return false;
  if (Math.abs(Math.floor(Date.now() / 1000) - timestamp) > 300) return false; // reject old requests
  var expected = 'sha256=' + crypto.createHmac('sha256', WEBHOOK_SECRET).update(timestamp + '.' + rawBody).digest('hex');
  var a = Buffer.from(expected);
  var b = Buffer.from(signatureHeader);
  return a.length === b.length && crypto.timingSafeEqual(a, b);
}

function readBody(req) {
  return new Promise(function (resolve, reject) {
    var chunks = [];
    req.on('data', function (c) { chunks.push(c); });
    req.on('end', function () { resolve(Buffer.concat(chunks).toString('utf8')); });
    req.on('error', reject);
  });
}

function sendJson(res, status, body) {
  res.writeHead(status, { 'content-type': 'application/json', 'access-control-allow-origin': '*' });
  res.end(JSON.stringify(body));
}

function sendText(res, status, text) {
  res.writeHead(status, { 'content-type': 'text/plain' });
  res.end(text);
}

// ---- send an order to Dasenter with a key (the Dasenter API) ----
// A real, read-only request to Dasenter with your API key (GET /api/orders). Dasenter marks the API connection
// as used only when it genuinely receives a request made with the key — this is that request. It runs once when
// the server starts, and again whenever you open http://127.0.0.1:PORT/dasenter/api-check.
async function checkApiConnection() {
  if (!API_KEY) return { ok: false, error: 'DASENTER_API_KEY is not set in .env.' };
  try {
    var response = await fetch(DASENTER + '/api/orders?pageSize=1', { headers: { authorization: 'Bearer ' + API_KEY } });
    if (!response.ok) return { ok: false, status: response.status, error: 'Dasenter rejected the API key (HTTP ' + response.status + ').' };
    return { ok: true };
  } catch (err) {
    return { ok: false, error: 'Could not reach Dasenter at ' + DASENTER + ': ' + err.message };
  }
}

// The products Dasenter pushed to you. They are saved in products.json (next to server.js) so a restart keeps them.
var PRODUCTS_FILE = path.join(__dirname, 'products.json');
var products = [];
try { products = JSON.parse(fs.readFileSync(PRODUCTS_FILE, 'utf8')); } catch (e) { products = []; }
function saveProducts() { fs.writeFileSync(PRODUCTS_FILE, JSON.stringify(products, null, 2)); }

async function postOrder(order, key) {
  var response = await fetch(DASENTER + '/api/orders', {
    method: 'POST',
    headers: { 'content-type': 'application/json', authorization: 'Bearer ' + key },
    body: JSON.stringify({
      storeId: STORE_ID,
      externalId: order.externalId,
      customer: order.customer,
      items: order.items,
      total: order.total,
      currency: order.currency || 'NGN'
    })
  });
  var body = await response.json().catch(function () { return {}; });
  return { ok: response.ok, message: body.error && body.error.message };
}

// A real order uses the Dasenter API key. Dasenter's own connection tests (an order id starting
// "dasenter-verify-") are answered by whichever of your two keys belongs to the integration being
// verified, so for those try both.
async function forwardOrder(order) {
  var keys = String(order.externalId).indexOf('dasenter-verify-') === 0 ? [API_KEY, WEBHOOK_KEY] : [API_KEY];
  var last = { ok: false, message: 'No Dasenter API key is set in .env.' };
  for (var i = 0; i < keys.length; i++) {
    if (!keys[i]) continue;
    last = await postOrder(order, keys[i]);
    if (last.ok) return last;
  }
  return last;
}

// ---- serve the website in ./public ----
var TYPES = { '.html': 'text/html', '.css': 'text/css', '.js': 'application/javascript', '.txt': 'text/plain' };
function serveStatic(res, pathname) {
  var root = path.join(__dirname, 'public');
  var file = path.join(root, pathname === '/' ? 'index.html' : pathname);
  if (file.indexOf(root) !== 0 || !fs.existsSync(file) || fs.statSync(file).isDirectory()) return sendJson(res, 404, { error: 'not_found' });
  res.writeHead(200, { 'content-type': TYPES[path.extname(file)] || 'application/octet-stream' });
  res.end(fs.readFileSync(file));
}


`;

const DASENTER_SERVER_ON = `// server.js — one small Node server for the whole Dasenter connection:
// the Dasenter API, the JavaScript SDK and Dasenter Webhooks, all on one website.
// Verified Reconnect ON: it answers every real check.
//
//   1. Fill in .env and public/index.html (replace every PASTE_... value).
//   2. Start it:   node server.js
//   3. In Dasenter, save this address as the website address in Settings, and
//      http://127.0.0.1:4003/dasenter/products as the Outbound product push destination.
//   4. Press Verify Connection in Dasenter. Pushed products show on the website at http://127.0.0.1:4003/
` + SERVER_HELPERS + `var VERIFY_CODE = process.env.DASENTER_VERIFY_CODE; // the code under "Prove you control this destination"
var orderStatuses = {};

var server = http.createServer(async function (req, res) {
  try {
    var url = new URL(req.url, 'http://localhost');
    var p = url.pathname;
    // Dasenter's older /nexora/... addresses work exactly like /dasenter/...
    if (p.indexOf('/nexora/') === 0) p = '/dasenter/' + p.slice('/nexora/'.length);
    // lets your page read /dasenter/store-products even when it is opened from another address (e.g. VS Code Live Server)
    if (req.method === 'GET' && p === '/dasenter/api-check') { var checked = await checkApiConnection(); return sendJson(res, checked.ok ? 200 : 502, checked); }
    // The list your own web page shows. (Dasenter's signed pull is /dasenter/products; this one is for visitors.)
    if (req.method === 'GET' && p === '/dasenter/order-statuses') return sendJson(res, 200, orderStatuses);
    if (req.method === 'GET' && p === '/dasenter/store-products') return sendJson(res, 200, { products: products, storeId: STORE_ID, dasenter: DASENTER });
    if (req.method === 'OPTIONS') { res.writeHead(204, { 'access-control-allow-origin': '*', 'access-control-allow-headers': 'content-type', 'access-control-allow-methods': 'POST, OPTIONS' }); return res.end(); }

    // Domain Verified: prove you control this address.
    if (req.method === 'GET' && p === '/.well-known/dasenter-verify.txt') return sendText(res, 200, VERIFY_CODE || '');

    // Store ID Verified (optional): confirm this server knows the right Store ID.
    if (req.method === 'GET' && p === '/.well-known/dasenter-store-id.txt') return sendText(res, 200, STORE_ID || '');

    // The destination URL you saved in Dasenter — Pull (GET). The signature is over an EMPTY body.
    if (req.method === 'GET' && p === '/dasenter/products') {
      if (!verifySignature(req.headers['x-nexora-timestamp'], req.headers['x-nexora-signature'], '')) return sendJson(res, 401, { error: 'invalid_signature' });
      return sendJson(res, 200, { products: products });
    }

    // The same URL — Push (POST), and the Order Forwarding test.
    if (req.method === 'POST' && p === '/dasenter/products') {
      var raw = await readBody(req);
      if (!verifySignature(req.headers['x-nexora-timestamp'], req.headers['x-nexora-signature'], raw)) return sendJson(res, 401, { error: 'invalid_signature' });
      var message = JSON.parse(raw);

      // Order Forwarding: Dasenter sends a one-time challenge; call back with your Dasenter Webhooks key.
      if (message.event === 'order_forwarding.verify') {
        await fetch(DASENTER + '/api/integrations/verify-order-forwarding-callback', {
          method: 'POST',
          headers: { 'content-type': 'application/json', authorization: 'Bearer ' + WEBHOOK_KEY },
          body: JSON.stringify({ challenge: message.data.challenge, storeId: STORE_ID })
        });
        return sendJson(res, 200, { status: 'ok' });
      }

      // Push: Dasenter sends a product.
      if (message.event === 'product.push' && message.data && message.data.sku) {
        var existing = products.filter(function (x) { return x.sku === message.data.sku; })[0];
        products = products.filter(function (x) { return x.sku !== message.data.sku; }).concat([message.data]);
        saveProducts();
        return sendJson(res, 200, { status: 'ok', action: existing ? 'updated' : 'created', productRef: message.data.sku });
      }
      return sendJson(res, 200, { status: 'ok' });
    }

    // Delete: Dasenter removes a product — signed over an EMPTY body.
    if (req.method === 'DELETE' && p.indexOf('/dasenter/products/') === 0) {
      if (!verifySignature(req.headers['x-nexora-timestamp'], req.headers['x-nexora-signature'], '')) return sendJson(res, 401, { error: 'invalid_signature' });
      var sku = decodeURIComponent(p.slice('/dasenter/products/'.length));
      products = products.filter(function (x) { return x.sku !== sku; });
      saveProducts();
      return sendJson(res, 200, { status: 'ok', sku: sku });
    }

    // Status: Dasenter tells you an order's new status.
    if (req.method === 'POST' && p === '/dasenter/orders/status') {
      var rawStatus = await readBody(req);
      if (!verifySignature(req.headers['x-nexora-timestamp'], req.headers['x-nexora-signature'], rawStatus)) return sendJson(res, 401, { error: 'invalid_signature' });
      var update = JSON.parse(rawStatus).data;
      orderStatuses[update.externalId] = update.status;
      return sendJson(res, 200, { status: 'ok' });
    }

    // Orders from your website: forward them to Dasenter with your key.
    if (req.method === 'POST' && p === '/dasenter/orders') {
      var order = JSON.parse(await readBody(req));
      var result = await forwardOrder(order);
      if (!result.ok) return sendJson(res, 502, { status: 'failed', error: result.message });
      return sendJson(res, 200, { status: 'ok' });
    }

    serveStatic(res, p);
  } catch (error) {
    sendJson(res, 500, { error: String(error && error.message) });
  }
});

server.listen(PORT, '127.0.0.1', function () {
  console.log('Dasenter connection server on http://127.0.0.1:' + PORT);
  checkApiConnection().then(function (r) { console.log(r.ok ? 'Dasenter API check: the API key works.' : 'Dasenter API check failed: ' + r.error); });
});
`;

const DASENTER_SERVER_OFF = `// server.js — one small Node server for the whole Dasenter connection:
// the Dasenter API, the JavaScript SDK and Dasenter Webhooks, all on one website.
// Verified Reconnect OFF: it answers the lighter checks.
//
//   1. Fill in .env and public/index.html (replace every PASTE_... value).
//   2. Start it:   node server.js
//   3. In Dasenter, save http://127.0.0.1:4003/dasenter/products as the Outbound product push destination.
//   4. Press Verify Connection in Dasenter. Pushed products show on the website at http://127.0.0.1:4003/
` + SERVER_HELPERS + `
var server = http.createServer(async function (req, res) {
  try {
    var url = new URL(req.url, 'http://localhost');
    var p = url.pathname;
    // Dasenter's older /nexora/... addresses work exactly like /dasenter/...
    if (p.indexOf('/nexora/') === 0) p = '/dasenter/' + p.slice('/nexora/'.length);
    // lets your page read /dasenter/store-products even when it is opened from another address (e.g. VS Code Live Server)
    if (req.method === 'GET' && p === '/dasenter/api-check') { var checked = await checkApiConnection(); return sendJson(res, checked.ok ? 200 : 502, checked); }
    // The list your own web page shows. (Dasenter's signed pull is /dasenter/products; this one is for visitors.)
    if (req.method === 'GET' && p === '/dasenter/order-statuses') return sendJson(res, 200, orderStatuses);
    if (req.method === 'GET' && p === '/dasenter/store-products') return sendJson(res, 200, { products: products, storeId: STORE_ID, dasenter: DASENTER });
    if (req.method === 'OPTIONS') { res.writeHead(204, { 'access-control-allow-origin': '*', 'access-control-allow-headers': 'content-type', 'access-control-allow-methods': 'POST, OPTIONS' }); return res.end(); }

    // The destination URL you saved in Dasenter — Pull (GET). The signature is over an EMPTY body.
    if (req.method === 'GET' && p === '/dasenter/products') {
      if (!verifySignature(req.headers['x-nexora-timestamp'], req.headers['x-nexora-signature'], '')) return sendJson(res, 401, { error: 'invalid_signature' });
      return sendJson(res, 200, { products: products });
    }

    // The same URL — Push (POST). A wrong signature is rejected: that is how Dasenter knows this server
    // holds the current whsec_ secret.
    if (req.method === 'POST' && p === '/dasenter/products') {
      var raw = await readBody(req);
      if (!verifySignature(req.headers['x-nexora-timestamp'], req.headers['x-nexora-signature'], raw)) return sendJson(res, 401, { error: 'invalid_signature' });
      var message = JSON.parse(raw);
      if (message.event === 'product.push' && message.data && message.data.sku) {
        var existing = products.filter(function (x) { return x.sku === message.data.sku; })[0];
        products = products.filter(function (x) { return x.sku !== message.data.sku; }).concat([message.data]);
        saveProducts();
        return sendJson(res, 200, { status: 'ok', action: existing ? 'updated' : 'created', productRef: message.data.sku });
      }
      return sendJson(res, 200, { status: 'ok' });
    }

    // Orders from your website: forward them to Dasenter with your key. Dasenter also sends a test order here
    // to prove your keys are current — this route answers it.
    if (req.method === 'POST' && p === '/dasenter/orders') {
      var order = JSON.parse(await readBody(req));
      var result = await forwardOrder(order);
      if (!result.ok) return sendJson(res, 502, { status: 'failed', error: result.message });
      return sendJson(res, 200, { status: 'ok' });
    }

    serveStatic(res, p);
  } catch (error) {
    sendJson(res, 500, { error: String(error && error.message) });
  }
});

server.listen(PORT, '127.0.0.1', function () {
  console.log('Dasenter connection server on http://127.0.0.1:' + PORT);
  checkApiConnection().then(function (r) { console.log(r.ok ? 'Dasenter API check: the API key works.' : 'Dasenter API check failed: ' + r.error); });
});
`;

const DASENTER_ENV_ON = `# Read once when the server starts — restart it after any change.
PORT=4003
DASENTER_API_BASE=https://app.dasenter.com
DASENTER_STORE_ID=PASTE_YOUR_STORE_ID

# The secret key (nx_live_...) of the Dasenter API integration:
DASENTER_API_KEY=PASTE_THE_DASENTER_API_KEY
# The secret key (nx_live_...) of the Dasenter Webhooks integration:
DASENTER_WEBHOOK_KEY=PASTE_THE_DASENTER_WEBHOOKS_KEY
# The whsec_... secret shown when you saved the Outbound product push destination:
DASENTER_WEBHOOK_SECRET=PASTE_THE_WHSEC_SECRET
# The code shown under "Prove you control this destination":
DASENTER_VERIFY_CODE=PASTE_THE_VERIFY_CODE
`;

const DASENTER_ENV_OFF = `# Read once when the server starts — restart it after any change.
PORT=4003
DASENTER_API_BASE=https://app.dasenter.com
DASENTER_STORE_ID=PASTE_YOUR_STORE_ID

# The secret key (nx_live_...) of the Dasenter API integration:
DASENTER_API_KEY=PASTE_THE_DASENTER_API_KEY
# The secret key (nx_live_...) of the Dasenter Webhooks integration:
DASENTER_WEBHOOK_KEY=PASTE_THE_DASENTER_WEBHOOKS_KEY
# The whsec_... secret shown when you saved the Outbound product push destination:
DASENTER_WEBHOOK_SECRET=PASTE_THE_WHSEC_SECRET
`;

export const folders: FileFolder[] = [
  {
    id: 'dasenter-on',
    name: 'Dasenter — Verified Reconnect ON',
    files: [
      { path: 'server.js', language: 'javascript', content: DASENTER_SERVER_ON },
      { path: '.env', language: 'bash', content: DASENTER_ENV_ON },
      { path: 'package.json', language: 'json', content: DASENTER_PACKAGE_JSON },
      { path: 'public/index.html', language: 'html', content: DASENTER_INDEX_HTML },
      { path: 'public/cart.html', language: 'html', content: DASENTER_CART_HTML },
      { path: 'public/orders.html', language: 'html', content: DASENTER_ORDERS_HTML },
      { path: 'public/store.js', language: 'javascript', content: DASENTER_STORE_JS },
      { path: 'public/style.css', language: 'css', content: STYLE_CSS, hidden: true },
    ],
  },
  {
    id: 'dasenter-off',
    name: 'Dasenter — Verified Reconnect OFF',
    files: [
      { path: 'server.js', language: 'javascript', content: DASENTER_SERVER_OFF },
      { path: '.env', language: 'bash', content: DASENTER_ENV_OFF },
      { path: 'package.json', language: 'json', content: DASENTER_PACKAGE_JSON },
      { path: 'public/index.html', language: 'html', content: DASENTER_INDEX_HTML },
      { path: 'public/cart.html', language: 'html', content: DASENTER_CART_HTML },
      { path: 'public/orders.html', language: 'html', content: DASENTER_ORDERS_HTML },
      { path: 'public/store.js', language: 'javascript', content: DASENTER_STORE_JS },
      { path: 'public/style.css', language: 'css', content: STYLE_CSS, hidden: true },
    ],
  },
  {
    id: 'frontend-sdk-on',
    name: 'Frontend SDK — Verified Reconnect ON',
    files: [
      { path: 'index.html', language: 'html', content: FRONTEND_INDEX_HTML },
      { path: 'app.js', language: 'javascript', content: FRONTEND_APP_JS },
      // Verified Reconnect ON also asks you to prove you own the website: this file must contain only the code
      // shown under "Prove you control this website" on the Frontend SDK setup page, and be reachable at
      // <your website>/.well-known/dasenter-verify.txt
      { path: '.well-known/dasenter-verify.txt', language: 'text', content: FRONTEND_PROOF },
      { path: 'style.css', language: 'css', content: STYLE_CSS, hidden: true },
    ],
  },
  {
    id: 'frontend-sdk-off',
    name: 'Frontend SDK — Verified Reconnect OFF',
    files: [
      { path: 'index.html', language: 'html', content: FRONTEND_INDEX_HTML },
      { path: 'app.js', language: 'javascript', content: FRONTEND_APP_JS },
      { path: 'style.css', language: 'css', content: STYLE_CSS, hidden: true },
    ],
  },
];
