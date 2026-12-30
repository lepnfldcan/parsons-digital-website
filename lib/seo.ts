import type { Metadata } from 'next';

/** The one official address. Everything else (www, *.vercel.app) redirects here. */
export const SITE_URL = 'https://parsonsdigital.com';

const SITE_TITLE = 'Parsons Digital | Web Design & Digital Services';
const SITE_DESCRIPTION =
  'I build websites for service businesses — clear prices, you own everything, and you work directly with me.';

/**
 * A self-referencing canonical plus an og:url that matches it, for one route.
 * Paths are resolved against metadataBase (set in app/layout.tsx), and never include query strings.
 * Page-level openGraph replaces the layout's, so the shared fields are repeated here.
 */
export function pageUrls(path: string): Pick<Metadata, 'alternates' | 'openGraph'> {
  return {
    alternates: { canonical: path },
    openGraph: {
      url: path,
      title: SITE_TITLE,
      description: SITE_DESCRIPTION,
      type: 'website',
      siteName: 'Parsons Digital',
    },
  };
}

export const siteMetadata: Metadata = {
  title: SITE_TITLE,
  description: SITE_DESCRIPTION,
  metadataBase: new URL(SITE_URL),
  // No canonical or og:url here: each page sets its own with pageUrls(), so the 404 page doesn't claim the homepage's address.
  openGraph: {
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    type: 'website',
    siteName: 'Parsons Digital',
  },
};
