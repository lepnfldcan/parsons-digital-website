import { CONTACT } from '@/lib/contact';
import { visibleFaqs as faqs, faqAnswerText } from '@/lib/faq';

const SITE = `https://${CONTACT.website}`;

// JSON-LD for the homepage: who the business is, plus the FAQ so Google can show it as a rich result.
// The FAQPage is built from the same lib/faq.ts data the visible FAQ renders, so the two always match word for word.
// Organization (not LocalBusiness) because the street address is intentionally hidden.
export const homeJsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Organization',
      '@id': `${SITE}/#organization`,
      name: 'Parsons Digital',
      url: SITE,
      logo: `${SITE}/icon-192.png`,
      email: CONTACT.email,
      telephone: CONTACT.phone,
      founder: { '@type': 'Person', name: 'Liam Parsons' },
      areaServed: ['Canada', 'United States', 'Mexico'],
      knowsAbout: ['Web design', 'Search engine optimization', 'Google Business Profile', 'AI tools for small business'],
      contactPoint: {
        '@type': 'ContactPoint',
        contactType: 'sales',
        email: CONTACT.email,
        telephone: CONTACT.phone,
        availableLanguage: ['English'],
      },
    },
    {
      '@type': 'WebSite',
      '@id': `${SITE}/#website`,
      url: SITE,
      name: 'Parsons Digital',
      publisher: { '@id': `${SITE}/#organization` },
    },
    {
      '@type': 'FAQPage',
      '@id': `${SITE}/#faq`,
      mainEntity: faqs.map((f) => ({
        '@type': 'Question',
        name: f.q,
        acceptedAnswer: { '@type': 'Answer', text: faqAnswerText(f) },
      })),
    },
  ],
};
