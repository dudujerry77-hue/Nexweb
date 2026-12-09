import { describe, expect, it } from 'vitest';
// eslint-disable-next-line @typescript-eslint/no-var-requires
const { appRedirects, appRewrites } = require('../domainRoutes') as {
  appRedirects: () => { source: string; destination: string; permanent: boolean }[];
  appRewrites: () => { source: string; destination: string }[];
};

const redirects = appRedirects();
const destinationOf = (source: string) => redirects.find((rule) => rule.source === source)?.destination;

describe('dasenter.com (Nexweb) keeps old owner-app links working', () => {
  it('sends owner-app pages to app.dasenter.com, keeping the rest of the path', () => {
    for (const path of ['login', 'register', 'dashboard', 'checkout', 'sdk', 'receipt', 'invite', 'join', 'worker', 'forgot-password', 'verify-email']) {
      expect(destinationOf(`/${path}`)).toBe(`https://app.dasenter.com/${path}`);
      expect(destinationOf(`/${path}/:rest*`)).toBe(`https://app.dasenter.com/${path}/:rest*`);
    }
    expect(redirects.filter((rule) => rule.destination.startsWith('https://app.dasenter.com')).every((rule) => rule.permanent)).toBe(true);
  });

  it('sends developer links to dev.dasenter.com without the /developer prefix', () => {
    expect(destinationOf('/developer/:rest*')).toBe('https://dev.dasenter.com/:rest*');
  });

  it('maps the old public pages to their Nexweb names', () => {
    expect(destinationOf('/features/:slug')).toBe('/learn-more/:slug');
    expect(destinationOf('/connectors/:slug')).toBe('/connect/:slug');
    expect(redirects.findIndex((rule) => rule.source === '/features/customers')).toBeLessThan(redirects.findIndex((rule) => rule.source === '/features/:slug'));
  });

  it('redirects every API path except the ones it proxies for Dasent monitoring', () => {
    const apiRule = redirects.find((rule) => rule.source.startsWith('/api/'));
    const group = apiRule?.source.match(/^\/api\/:rest\((.*)\)$/)?.[1];
    expect(group).toBeTruthy();
    const redirected = new RegExp(`^${group}$`);
    for (const path of ['orders', 'products', 'checkout/store/orders', 'dasent/userx', 'healthz']) expect(redirected.test(path)).toBe(true);
    for (const path of ['health', 'dasent/users', 'dasent/users/abc/admin']) expect(redirected.test(path)).toBe(false);
    const proxied = appRewrites().map((rule) => rule.source);
    expect(proxied).toEqual(expect.arrayContaining(['/api/health', '/api/dasent/users', '/api/dasent/users/:rest*', '/sitemap-shops.xml']));
    expect(appRewrites().every((rule) => rule.destination.startsWith('https://app.dasenter.com/'))).toBe(true);
  });
});
