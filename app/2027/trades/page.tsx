import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { pageUrls } from '@/lib/seo';
import { launchItem } from '@/lib/launch-2027';
import { SingleOfferFlyer } from '../flyer';

// Single-offer flyer for outreach emails. Copy and prices come from lib/launch-2027.ts.
const item = launchItem('trades-site');

export const metadata: Metadata = {
  title: 'Trades Websites, Founding Rate — Parsons Digital',
  description: 'A website that gets your phone ringing, for roofers, plumbers, HVAC and electricians: $499 founding rate, or 3 monthly payments of $183.',
  ...pageUrls('/2027/trades'),
};

export default function Page() {
  if (!item) notFound();
  return (
    <SingleOfferFlyer
      item={item}
      headline="A website that gets your phone ringing"
      intro="I'm Liam. I fix the digital things that quietly cost trades businesses jobs — missed calls, quote requests that go nowhere, invisible Google profiles — with a site built for roofers, plumbers, HVAC and electricians. Founding-client rates until February 15."
      check="Phone number hard to tap? No way to ask for a quote online? Start below."
    />
  );
}
