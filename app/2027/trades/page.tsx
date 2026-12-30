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
      intro="Built for roofers, plumbers, HVAC and electricians, with click-to-call on every page. Founding rate for my first 5 clients."
    />
  );
}
