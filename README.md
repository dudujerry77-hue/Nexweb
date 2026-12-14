# Nexweb

The public website, product explanation site, and learning center for
[Dasenter](../README.md). A separate Next.js app, nested inside the Dasenter
repository for convenience only — see `../docs/ARCHITECTURE.md` "Nexweb
(the public/docs site)" for exactly how the two relate.

## Run it


```bash
npm install
npm run dev      # http://localhost:4100
```

`npm run build && npm start` builds and serves the production build, also
on port 4100. `npm test` runs its content/security test suite; `npm run
typecheck` runs `tsc --noEmit`.

Nexweb links out to the real Dasenter dashboard (default
`http://localhost:3001`, overridable via `NEXORA_NEXWEB_URL` on the
**Dasenter** side — see `../.env.example`) but has no runtime dependency on
Dasenter being up: every page here is static content, built once, that
happens to contain a few outbound links.

## Deploy (dasenter.com)

Nexweb is the site at `dasenter.com` (and `www`); the store-owner app is `app.dasenter.com`, the developer app `dev.dasenter.com`.

- Point `dasenter.com` and `www.dasenter.com` DNS at this deployment.
- Environment (all optional, the defaults are production values):
  - `NEXWEB_SITE_URL` — this site's origin for canonicals/sitemap (default `https://dasenter.com`; Vercel previews use their own URL).
  - `NEXT_PUBLIC_DASENTER_APP_URL` — the owner app (default `https://app.dasenter.com`). Set `http://localhost:3001` for local work against a local app; it is read at build time.
  - `NEXT_PUBLIC_DASENTER_DEV_URL` — the developer app (default `https://dev.dasenter.com`).
- `domainRoutes.js` keeps old `dasenter.com` links working: owner-app paths (`/login`, `/dashboard`, `/checkout`, `/sdk`, `/api/*`, …) redirect to the app, `/developer/*` to the developer app, `/features` and `/connectors` to `/learn-more` and `/connect`; `/api/health`, `/api/dasent/users*` and `/sitemap-shops.xml` are proxied to the app.
- `/stores` reads the app's public `GET /api/public/stores` and `/api/public/stores/search`.

## What's here

- `/` — landing page
- `/learn-more` — every real, implemented Dasenter feature, grouped by
  category (`src/content/features.ts` is the single source of truth)
- `/learn-more/<slug>` — one detailed page per feature: what it is, why it
  matters, how it works, how to use it, real code examples where relevant,
  and honest limitations
- `/get-started` — a full step-by-step walkthrough for connecting a store,
  including the developer-installation-code alternative

`tests/content.test.ts` enforces that every feature has real content (no
empty sections) and that no real Dasenter credential format ever appears
anywhere in this site's source.
