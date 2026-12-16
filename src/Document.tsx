import type { ReactNode } from 'react';
import { Footer, Masthead, type NavItem } from './components/Chrome';
import type { Site, SitePath } from './content';

export interface AssetUrls {
  /** Hashed stylesheet emitted by the client build. */
  readonly stylesheet: string;
  /** Latin subset of the heading face; preloaded because the hero headline renders with it. */
  readonly headingFont: string;
}

export interface PageHead {
  readonly title: string;
  readonly description: string;
  readonly path: SitePath;
  readonly indexable: boolean;
  readonly structuredData?: Readonly<Record<string, unknown>>;
}

// JSON-LD is a data block rather than script (CSP does not apply); escaping "<" keeps any value
// from closing the element early.
const jsonLd = (data: Readonly<Record<string, unknown>>): string => JSON.stringify(data).replaceAll('<', '\\u003c');

export function PageShell({
  site,
  head,
  assets,
  nav,
  year,
  children,
}: {
  readonly site: Site;
  readonly head: PageHead;
  readonly assets: AssetUrls;
  readonly nav: readonly NavItem[];
  readonly year: number;
  readonly children: ReactNode;
}) {
  const url = new URL(head.path, site.origin).href;
  const image = new URL(site.socialImage.src, site.origin).href;
  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <title>{head.title}</title>
        <meta name="description" content={head.description} />
        {head.indexable ? <link rel="canonical" href={url} /> : <meta name="robots" content="noindex" />}
        <meta name="color-scheme" content="dark" />
        <meta name="theme-color" content={site.themeColor} />
        <link rel="preload" href={assets.headingFont} as="font" type="font/woff2" crossOrigin="anonymous" />
        <link rel="stylesheet" href={assets.stylesheet} />
        <link rel="icon" href="/favicon.ico" sizes="32x32" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        {head.indexable && (
          <>
            <meta property="og:type" content="website" />
            <meta property="og:site_name" content={site.name} />
            <meta property="og:locale" content="en_US" />
            <meta property="og:title" content={head.title} />
            <meta property="og:description" content={head.description} />
            <meta property="og:url" content={url} />
            <meta property="og:image" content={image} />
            <meta property="og:image:width" content={String(site.socialImage.width)} />
            <meta property="og:image:height" content={String(site.socialImage.height)} />
            <meta property="og:image:alt" content={site.socialImage.alt} />
            <meta name="twitter:card" content="summary_large_image" />
          </>
        )}
        {head.structuredData && (
          <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(head.structuredData) }} />
        )}
      </head>
      <body>
        <a className="skip" href="#main">
          Skip to content
        </a>
        <Masthead site={site} nav={nav} />
        <main id="main">{children}</main>
        <Footer site={site} nav={nav} year={year} />
      </body>
    </html>
  );
}
