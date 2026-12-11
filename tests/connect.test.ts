import { describe, expect, it } from 'vitest';
import { CONNECTOR_SLUGS, CONNECTOR_TYPES, features, getFeature } from '@/content/features';

describe('Nexweb connection guides', () => {
  it('lists the visible connector types', () => {
    expect(CONNECTOR_TYPES.map(({ label }) => label)).toEqual([
      'Dasenter', 'Frontend', 'Developer connection', 'Shop site',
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
