import type { MetadataRoute } from 'next';

// Generated at build time and served at /sitemap.xml (robots.txt already points here).
// Only public, indexable pages belong in it — /thank-you is noindex, so it's left out.
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: 'https://parsonsdigital.com',
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 1,
    },
  ];
}
