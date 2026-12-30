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
      intro="I'm Liam. I fix the digital things that quietly cost med spas clients — broken booking links, consultation requests that go nowhere, treatments nobody can find — with a polished site that turns visits into bookings. Founding-client rates until February 15."
      check="No way to book a consultation online? Treatments buried on one long page? Start below."
    />
  );
}
