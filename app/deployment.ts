const configuredOrigin = process.env.SITE_URL?.trim();
const vercelOrigin = process.env.VERCEL_PROJECT_PRODUCTION_URL?.trim();

function parseOrigin(value: string): URL {
  const url = URL.parse(value);

  if (
    !url ||
    url.protocol !== 'https:' ||
    !/^(?:[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\.)+[a-z0-9](?:[a-z0-9-]*[a-z0-9])?$/i.test(url.hostname) ||
    url.username ||
    url.password ||
    url.pathname !== '/' ||
    url.search ||
    url.hash
  ) {
    throw new Error('SITE_URL and the Vercel production URL must be HTTPS origins with a domain name and without credentials, a path, a query, or a fragment.');
  }

  return new URL(url.origin);
}

export const siteOrigin = configuredOrigin
  ? parseOrigin(configuredOrigin)
  : vercelOrigin
    ? parseOrigin(`https://${vercelOrigin}`)
    : undefined;

export const isIndexable = Boolean(siteOrigin) &&
  (!process.env.VERCEL_ENV || process.env.VERCEL_ENV === 'production');
