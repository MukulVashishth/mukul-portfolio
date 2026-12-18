# Mukul Vashishth portfolio

A single-page Next.js and TypeScript portfolio with local fonts, a downloadable résumé, and search and social metadata.

## Run locally

Use Node.js 22 and npm. From the project directory, run:

```sh
npm ci
npm run dev
```

Open http://localhost:3000. Before deploying, run:

```sh
npm run lint
npm run typecheck
npm run build
npm start
```

## Deploy to Vercel

1. Push the project to a Git repository you control, then import it into Vercel and select the Next.js framework preset. If the project is in a larger repository, set the Root Directory to `mukul-portfolio`. Use Node.js 22.x and keep Vercel’s system environment variables enabled.
2. Deploy to Production. The assigned Vercel production hostname supplies the canonical URL, social image URL, and sitemap until the custom domain is configured.
3. When the custom domain is ready, add the preferred hostname under **Settings → Domains** and follow the DNS instructions shown by Vercel. Set the Production environment variable `SITE_URL` to the full HTTPS origin with no path or query. Redirect alternate hostnames to that origin where supported. Redeploy after changing the setting.
4. On the public origin, confirm that the homepage, `/robots.txt`, `/sitemap.xml`, `/og-image.png`, and `/Mukul_Vashishth_FE.pdf` respond successfully. Check the homepage source for the canonical URL, Open Graph image, and `ProfilePage` JSON-LD. Public preview deployments use `noindex` and omit a sitemap.

## Verify search and social previews

- Verify the custom domain in Google Search Console using the DNS record it supplies. Submit `/sitemap.xml`, run URL Inspection on the canonical homepage, and request indexing. Monitor the Page Indexing and Performance reports after Google crawls the site.
- Run the canonical URL through Google’s Rich Results Test to validate the profile markup.
- Open the canonical URL in LinkedIn Post Inspector and send it in a WhatsApp conversation to confirm the card shows the name, role, and image. If a previous card persists, LinkedIn Post Inspector can request a fresh scrape. WhatsApp clients may continue to show a cached preview.
- When updating the résumé, replace the file in `public/`. The PDF is publicly downloadable.
