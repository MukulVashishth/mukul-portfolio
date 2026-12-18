import { isIndexable, siteOrigin } from '../deployment';

export const dynamic = 'force-static';

export function GET() {
  if (!isIndexable || !siteOrigin) {
    return new Response(null, { status: 404 });
  }

  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url><loc>${siteOrigin.href}</loc></url>
</urlset>`,
    { headers: { 'Content-Type': 'application/xml; charset=utf-8' } },
  );
}
