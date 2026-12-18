import type { Metadata, Viewport } from 'next';
import localFont from 'next/font/local';
import type { ReactNode } from 'react';
import { isIndexable, siteOrigin } from './deployment';
import { description, jobTitle, pageTitle, siteName } from './site';
import { initializeTheme, themeColors } from './theme';
import './globals.css';

const fraunces = localFont({
  src: '../node_modules/@fontsource-variable/fraunces/files/fraunces-latin-opsz-normal.woff2',
  weight: '100 900',
  variable: '--font-fraunces',
  display: 'swap',
  adjustFontFallback: 'Times New Roman',
});

const inter = localFont({
  src: '../node_modules/@fontsource-variable/inter/files/inter-latin-wght-normal.woff2',
  weight: '100 900',
  variable: '--font-inter',
  display: 'swap',
});

const jetBrainsMono = localFont({
  src: '../node_modules/@fontsource-variable/jetbrains-mono/files/jetbrains-mono-latin-wght-normal.woff2',
  weight: '100 800',
  variable: '--font-jetbrains',
  display: 'swap',
  adjustFontFallback: false,
});

const canonical = siteOrigin?.href;
const socialImage = siteOrigin && {
  url: new URL('og-image.png', siteOrigin),
  type: 'image/png',
  width: 1200,
  height: 630,
  alt: `${siteName}, ${jobTitle}`,
};
const socialDescription =
  'Production web and mobile apps in React, Next.js, TypeScript and React Native. Frontend architecture, design systems and performance.';

export const metadata: Metadata = {
  title: pageTitle,
  description,
  authors: [{ name: siteName }],
  metadataBase: siteOrigin,
  alternates: canonical ? { canonical } : undefined,
  robots: { index: isIndexable, follow: isIndexable },
  openGraph: {
    type: 'website',
    siteName,
    title: pageTitle,
    description: socialDescription,
    ...(canonical && { url: canonical }),
    ...(socialImage && { images: [socialImage] }),
  },
  twitter: {
    card: 'summary_large_image',
    title: pageTitle,
    description: socialDescription,
    ...(socialImage && { images: [{ url: socialImage.url, alt: socialImage.alt }] }),
  },
};

export const viewport: Viewport = { colorScheme: 'light dark', themeColor: themeColors.light };

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en" className={`${fraunces.variable} ${inter.variable} ${jetBrainsMono.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: initializeTheme }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
