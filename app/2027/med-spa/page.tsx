import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { pageUrls } from '@/lib/seo';
import { LAUNCH_GROUPS } from '@/lib/launch-2027';
import { SingleOfferFlyer } from '../flyer';

// Single-offer flyer for outreach emails. Copy and prices come from lib/launch-2027.ts.
const item = LAUNCH_GROUPS.flatMap((g) => g.items).find((i) => i.id === 'med-spa-site');

export const metadata: Metadata = {
  title: 'Med Spa Websites, 2027 Launch Price — Parsons Digital',
  description: 'A polished, premium website for med spas and aesthetic clinics: $499 at launch, or 3 monthly payments of $175.',
  ...pageUrls('/2027/med-spa'),
};

export default function Page() {
  if (!item) notFound();
  return (
    <SingleOfferFlyer
      item={item}
      headline="A website for your med spa"
      intro="A polished, premium site that shows off your treatments and turns visits into bookings. Launch price for orders placed by June 30, 2027."
    />
  );
}
