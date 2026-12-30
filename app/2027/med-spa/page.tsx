import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { pageUrls } from '@/lib/seo';
import { launchItem } from '@/lib/launch-2027';
import { SingleOfferFlyer } from '../flyer';

// Single-offer flyer for outreach emails. Copy and prices come from lib/launch-2027.ts.
const item = launchItem('med-spa-site');

export const metadata: Metadata = {
  title: 'Med Spa Websites, Founding Rate — Parsons Digital',
  description: 'A polished, premium website for med spas and aesthetic clinics: $749 founding rate, or 3 monthly payments of $275.',
  ...pageUrls('/2027/med-spa'),
};

export default function Page() {
  if (!item) notFound();
  return (
    <SingleOfferFlyer
      item={item}
      headline="A website for your med spa"
      intro="A polished, premium site that shows off your treatments and turns visits into bookings. Founding rate for my first 5 clients."
    />
  );
}
