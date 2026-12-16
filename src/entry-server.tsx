import type { ReactElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { content, type Site } from './content';
import { PageShell, type AssetUrls, type PageHead } from './Document';
import { assertContent } from './guards';
import { HomePage, homeNav } from './HomePage';
import { NotFoundPage } from './NotFoundPage';

// The prerender audit reads the published origin from here.
export { content };

export interface RenderedPage {
  readonly file: 'index.html' | '404.html';
  readonly html: string;
}

const toHtml = (tree: ReactElement): string => `<!doctype html>${renderToStaticMarkup(tree)}`;

function structuredData(site: Site): Readonly<Record<string, unknown>> {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': `${site.origin}/#organization`,
    name: site.legalName,
    url: `${site.origin}/`,
    logo: new URL(site.logo.src, site.origin).href,
    email: `mailto:${site.contact.email}`,
    description: site.description,
  };
}

/** Renders every page; `site` defaults to the published content and the build fails on invalid content. */
export function render(assets: AssetUrls, site: Site = content): readonly RenderedPage[] {
  assertContent(site);
  const year = new Date().getUTCFullYear();
  const nav = homeNav(site);
  const home: PageHead = {
    title: site.title,
    description: site.description,
    path: '/',
    indexable: true,
    structuredData: structuredData(site),
  };
  const notFound: PageHead = {
    title: `Page not found — ${site.legalName}`,
    description: site.description,
    path: '/404',
    indexable: false,
  };
  const page = (head: PageHead, body: ReactElement): string =>
    toHtml(
      <PageShell site={site} head={head} assets={assets} nav={nav} year={year}>
        {body}
      </PageShell>,
    );
  return [
    { file: 'index.html', html: page(home, <HomePage site={site} />) },
    { file: '404.html', html: page(notFound, <NotFoundPage />) },
  ];
}
