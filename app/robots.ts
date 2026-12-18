import type { MetadataRoute } from 'next';
import { isIndexable, siteOrigin } from './deployment';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: '*', allow: '/' },
    ...(isIndexable && siteOrigin && { sitemap: new URL('sitemap.xml', siteOrigin).href }),
  };
}
