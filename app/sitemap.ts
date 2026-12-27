import type { MetadataRoute } from 'next';
import { SITE_URL } from '@/lib/seo';

// Served at /sitemap.xml (robots.txt points here). Only final, indexable URLs on the official
// domain belong in it: never a URL that redirects. /thank-you is noindex, so it's left out.
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: SITE_URL, // same string as the homepage canonical
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 1,
    },
    {
      url: `${SITE_URL}/2027`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.8,
    },
  ];
}
