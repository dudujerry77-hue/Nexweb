import { describe, expect, it } from 'vitest';
import { CONNECTOR_SLUGS, CONNECTOR_TYPES, getFeature } from '@/content/features';

describe('Nexweb connection guides', () => {
  it('lists the six connector types from the Dasenter store selector', () => {
    expect(CONNECTOR_TYPES.map(({ label }) => label)).toEqual([
      'Dasenter', 'Frontend', 'Shopify', 'WooCommerce', 'Developer connection', 'Shop site',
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

  it('marks the native WooCommerce connector as coming soon', () => {
    expect(CONNECTOR_TYPES.find((type) => type.id === 'woocommerce')?.status).toBe('Coming soon');
    expect(getFeature('woocommerce')?.tutorial?.whatItDoes).toContain('coming soon');
  });
});
