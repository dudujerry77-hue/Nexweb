const configuredNexwebUrl = process.env.NEXWEB_SITE_URL?.replace(/\/+$/, '');
const vercelDeploymentUrl = process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : null;

export const NEXWEB_SITE_URL = configuredNexwebUrl ?? vercelDeploymentUrl ?? 'https://dasenter.com';
export const DASENTER_APP_URL = 'https://app.dasenter.com';
