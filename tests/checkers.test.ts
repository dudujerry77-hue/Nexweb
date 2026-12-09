import { describe, it, expect } from 'vitest';
import { guides, CONNECTORS, type ConnectorId } from '@/content/checkers';
import { features } from '@/content/features';

// eslint-disable-next-line @typescript-eslint/no-var-requires
const nextConfig = require('../next.config.js') as { redirects: () => Promise<{ source: string; destination: string }[]> };

const guide = (id: ConnectorId) => guides.find((g) => g.id === id)!;

// The rows the Dasenter dashboard's Verify Connection window shows for each
// connector, in the order it shows them (src/app/dashboard/integrations/[id]/page.tsx).
const DASHBOARD_ORDER: Record<ConnectorId, string[]> = {
  webhooks: ['Credential', 'SSRF Safe', 'Domain Verified', 'Store ID Verified', 'Order Forwarding', 'Availability', 'Responds', 'Valid', 'Supports'],
  api: ['Availability', 'Store ID Verified', 'Credential'],
  'js-sdk': ['Script', 'Store ID Verified', 'Public Key', 'API Base', 'Error Reporting'],
  'frontend-sdk': ['Credential', 'SSRF Safe', 'Availability', 'Domain Verified', 'Script', 'Store ID', 'Public Key', 'API Base', 'Product Reporting', 'Product Pull', 'Supports', 'Error Reporting'],
};

// Checkers that only look inside Dasenter (or at whether something is reachable):
// fixing them is a setup step, never code in the store's files, so they carry no code.
const NO_CODE: Record<ConnectorId, string[]> = {
  webhooks: ['credential', 'ssrf-safe', 'availability'],
  api: ['availability'],
  'js-sdk': ['error-reporting'],
  'frontend-sdk': ['credential', 'ssrf-safe', 'availability'],
};

describe('Checker reference', () => {
  it('has exactly the four connectors, and each guide holds only its checkers — no connector description', () => {
    expect(CONNECTORS.map((c) => c.id)).toEqual(['webhooks', 'api', 'js-sdk', 'frontend-sdk']);
    for (const g of guides) {
      expect(Object.keys(g).sort(), `${g.id} must hold only its checkers`).toEqual(['id', 'label', 'off', 'on']);
      expect(Object.keys(g.off)).toEqual(['entries']);
      expect(g.off.entries.length, `${g.id} must cover Verified Reconnect OFF`).toBeGreaterThan(0);
      for (const e of [...g.on, ...g.off.entries]) expect(Object.keys(e).sort(), `${g.id}/${e.id}`).toEqual(['errors', 'examples', 'id', 'name']);
    }
  });

  it('lists each connector\'s checkers in the same order as the dashboard\'s Verify Connection window', () => {
    for (const g of guides) expect(g.on.map((e) => e.name), g.id).toEqual(DASHBOARD_ORDER[g.id]);
  });

  it('every checker lists its errors, each with what it means and how to fix it', () => {
    for (const g of guides) {
      const ids = new Set<string>();
      for (const e of [...g.on, ...g.off.entries]) {
        expect(ids.has(e.id), `${g.id}: duplicate id ${e.id}`).toBe(false);
        ids.add(e.id);
        expect(e.errors.length, `${g.id}/${e.id} errors`).toBeGreaterThan(0);
        for (const err of e.errors) {
          expect(err.message.length, `${g.id}/${e.id} message`).toBeGreaterThan(5);
          expect(err.meaning.length, `${g.id}/${e.id} meaning`).toBeGreaterThan(5);
          expect(err.fix.length, `${g.id}/${e.id}: "${err.message}" has no fix`).toBeGreaterThan(0);
        }
      }
    }
  });

  it('code appears only on checkers whose fix is a change in the connected store\'s files', () => {
    for (const g of guides) {
      for (const e of [...g.on, ...g.off.entries]) {
        if (NO_CODE[g.id].includes(e.id) && g.on.includes(e)) {
          expect(e.examples, `${g.id}/${e.id} only looks inside Dasenter — guide, no code`).toHaveLength(0);
          expect(e.errors.every((err) => err.fix.length >= 2 || err.fix[0]!.length > 30), `${g.id}/${e.id} needs a real setup guide`).toBe(true);
        } else {
          expect(e.examples.length, `${g.id}/${e.id} needs code for the store's files`).toBeGreaterThan(0);
          for (const ex of e.examples) expect(ex.code.trim().length, `${g.id}/${e.id} empty example`).toBeGreaterThan(20);
        }
      }
    }
  });

  it('never mixes connectors: backend-only things stay out of the two no-backend connectors, and Webhooks-only things stay out of the API', () => {
    const text = (id: ConnectorId) => JSON.stringify([guide(id).on, guide(id).off]);

    for (const id of ['js-sdk', 'frontend-sdk'] as const) {
      const names = guide(id).on.map((e) => e.name);
      for (const backendOnly of ['Responds', 'Valid', 'Order Forwarding']) expect(names, `${id} must not list ${backendOnly}`).not.toContain(backendOnly);
      expect(text(id), `${id} has no signing secret`).not.toContain('whsec_');
      expect(text(id), `${id} has no server route code`).not.toContain('require(\'http\')');
      expect(text(id), `${id} has no Express`).not.toContain("require('express')");
    }

    expect(text('api')).not.toContain('whsec_');
    expect(guide('api').on.map((e) => e.name)).not.toContain('Domain Verified');
    expect(text('webhooks')).toContain('whsec_');

    // Only the Frontend SDK has its own-.js-file rule, and only the Dasenter API has the live/passive key check.
    expect(text('frontend-sdk')).toContain('no JavaScript file of its own');
    expect(text('js-sdk')).not.toContain('no JavaScript file of its own');
    expect(text('webhooks')).not.toContain('No qualifying real traffic');
    expect(text('api')).toContain('No qualifying real traffic');
  });

  it('the dashboard\'s old "Learn more about this check" links redirect to a real checker, and never shadow a real feature page', async () => {
    const redirects = (await nextConfig.redirects()).filter((r: { source: string }) => r.source.startsWith('/learn-more/'));
    expect(redirects.length).toBeGreaterThan(0);
    const featureSlugs = new Set(features.map((f) => f.slug));
    const entryIds = new Set(guides.flatMap((g) => [...g.on, ...g.off.entries].map((e) => e.id)));
    for (const r of redirects) {
      const slug = r.source.replace('/learn-more/', '');
      expect(featureSlugs.has(slug), `${slug} would hide a real /learn-more page`).toBe(false);
      const anchor = r.destination.replace('/checker#', '');
      expect(entryIds.has(anchor), `${r.source} -> #${anchor} is not a checker in any guide`).toBe(true);
    }
  });
});
