import { describe, expect, it } from 'vitest';
import { CONNECTOR_SLUGS, CONNECTOR_TYPES, features, getFeature } from '@/content/features';

describe('Nexweb connection guides', () => {
  it('lists the visible connector types', () => {
    expect(CONNECTOR_TYPES.map(({ label }) => label)).toEqual([
      'Dasenter', 'Frontend', 'Developer connection', 'Shop site', 'Shop payments',
    ]);
  });

  it('groups the three Dasenter connection methods under one expandable type', () => {
    const methods = CONNECTOR_TYPES.find((type) => type.id === 'dasenter')?.children ?? [];
    expect(methods).toEqual(['api', 'webhooks', 'javascript-sdk']);
    expect(methods.every((slug) => (CONNECTOR_SLUGS as readonly string[]).includes(slug))).toBe(true);
  });

  it('has a step-by-step tutorial for every connection method and no Checkout connector entry', () => {
    expect(CONNECTOR_SLUGS).not.toContain('checkout');
    for (const slug of CONNECTOR_SLUGS) {
      expect(getFeature(slug)?.tutorial, `missing /connect/${slug} tutorial`).toBeDefined();
    }
  });

  it('adds developer connection and shop site guides', () => {
    for (const slug of ['developer-connection', 'shop-site']) {
      const tutorial = getFeature(slug)?.tutorial;
      expect(tutorial?.steps.length, `${slug} steps`).toBeGreaterThan(0);
      expect(tutorial?.whatYouNeed.length, `${slug} prerequisites`).toBeGreaterThan(0);
    }
  });

  it('has a full payment guide for Paystack and Flutterwave', () => {
    for (const slug of ['paystack', 'flutterwave']) {
      const tutorial = getFeature(slug)?.tutorial;
      expect(tutorial?.stages?.length, `${slug} stages`).toBeGreaterThanOrEqual(6);
      for (const stage of tutorial?.stages ?? []) expect(stage.steps.length, stage.title).toBeGreaterThan(0);
      // Owners type passwords on these sites, so a guide may only ever link to the real ones.
      const links = [...(tutorial?.stages?.flatMap((stage) => stage.links ?? []) ?? []), tutorial!.costs!.source];
      for (const { href } of links) {
        const url = new URL(href);
        expect(url.protocol).toBe('https:');
        expect(url.hostname === `${slug}.com` || url.hostname.endsWith(`.${slug}.com`), href).toBe(true);
      }
    }
  });

  it('hides Shopify and WooCommerce everywhere on the site', () => {
    for (const slug of ['shopify', 'woocommerce']) {
      expect(getFeature(slug), slug).toBeUndefined();
      expect(features.map((f) => f.slug)).not.toContain(slug);
      expect(CONNECTOR_SLUGS as readonly string[]).not.toContain(slug);
    }
    const visibleText = JSON.stringify(features) + JSON.stringify(CONNECTOR_TYPES);
    expect(visibleText).not.toMatch(/shopify|woocommerce/i);
  });
});
