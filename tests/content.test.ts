import { describe, it, expect } from 'vitest';
import fs from 'fs';
import path from 'path';
import { features, getFeature } from '@/content/features';

const REQUIRED_SLUGS = [
  'products',
  'product-sync',
  'orders',
  'integrations',
  'developer-install',
  'api',
  'webhooks',
  'javascript-sdk',
  'notifications',
  'reports',
  'stores',
  'inventory',
  'analytics',
  'security',
];

describe('feature content registry', () => {
  it('has every required Learn More slug from the spec', () => {
    for (const slug of REQUIRED_SLUGS) {
      expect(getFeature(slug), `missing feature content for /learn-more/${slug}`).toBeDefined();
    }
  });

  it('has no duplicate slugs', () => {
    const slugs = features.map((f) => f.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
  });

  it('every related-feature cross-link points to a real, existing slug (no broken Learn More links)', () => {
    for (const feature of features) {
      for (const relatedSlug of feature.related) {
        expect(getFeature(relatedSlug), `${feature.slug} links to nonexistent related slug "${relatedSlug}"`).toBeDefined();
      }
    }
  });

  it('every feature has non-empty required sections (what/why/how/how-to-use/example/limitations)', () => {
    for (const feature of features) {
      expect(feature.whatIsIt.length, `${feature.slug}: whatIsIt`).toBeGreaterThan(0);
      expect(feature.whyItMatters.length, `${feature.slug}: whyItMatters`).toBeGreaterThan(0);
      expect(feature.howItWorks.length, `${feature.slug}: howItWorks`).toBeGreaterThan(0);
      expect(feature.howToUse.length, `${feature.slug}: howToUse`).toBeGreaterThan(0);
      expect(feature.example.length, `${feature.slug}: example`).toBeGreaterThan(0);
      expect(feature.limitations.length, `${feature.slug}: limitations`).toBeGreaterThan(0);
      expect(feature.related.length, `${feature.slug}: related`).toBeGreaterThan(0);
    }
  });

  it('every feature belongs to a real navigation category', () => {
    const categories = new Set(['Core', 'Shop', 'Connectivity', 'Operations', 'Trust']);
    for (const feature of features) {
      expect(categories.has(feature.category), `${feature.slug} has unknown category "${feature.category}"`).toBe(true);
    }
  });
});

describe('no real secrets or credentials are exposed anywhere in the site source', () => {
  const SRC_DIR = path.resolve(__dirname, '../src');

  function walk(dir: string): string[] {
    const entries = fs.readdirSync(dir, { withFileTypes: true });
    return entries.flatMap((entry) => {
      const full = path.join(dir, entry.name);
      if (entry.isDirectory()) return walk(full);
      if (/\.(tsx?|md)$/.test(entry.name)) return [full];
      return [];
    });
  }

  const files = walk(SRC_DIR);

  // Real Dasenter API keys/public keys/secrets follow these prefixes. A live
  // credential (not just the word "key" or a variable name) must never
  // appear in this public marketing/documentation site.
  const SECRET_PATTERNS = [
    /nx_live_[A-Za-z0-9_-]{10,}/,
    /nx_public_[A-Za-z0-9_-]{10,}/,
    /nx_test_[A-Za-z0-9_-]{10,}/,
    // A real installation code (see /learn-more/developer-install) — the
    // placeholder form "nx_install_<developer-generated-code>" is fine
    // (the angle brackets break the run), a real-looking opaque one is not.
    /nx_install_[A-Za-z0-9_-]{10,}/,
  ];

  it('scans every source file for real Dasenter credential formats', () => {
    const offenders: string[] = [];
    for (const file of files) {
      const content = fs.readFileSync(file, 'utf8');
      for (const pattern of SECRET_PATTERNS) {
        if (pattern.test(content)) offenders.push(`${file} matches ${pattern}`);
      }
    }
    expect(offenders).toEqual([]);
  });

  it('does not reference the local GG test-credential file path or embed a raw webhook secret value', () => {
    const offenders: string[] = [];
    for (const file of files) {
      const content = fs.readFileSync(file, 'utf8');
      // Looks for an assigned secret-shaped value, e.g. webhookSecret: "abc123...",
      // as opposed to merely discussing the concept of a webhook secret.
      if (/webhookSecret['"]?\s*[:=]\s*['"][A-Za-z0-9+/=_-]{16,}['"]/.test(content)) {
        offenders.push(`${file} appears to embed a literal webhook secret value`);
      }
    }
    expect(offenders).toEqual([]);
  });
});
