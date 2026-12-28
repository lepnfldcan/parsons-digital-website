import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { pageUrls } from '@/lib/seo';
import { LAUNCH_GROUPS } from '@/lib/launch-2027';
import { SingleOfferFlyer } from '../flyer';

// Single-offer flyer for outreach emails. Copy and prices come from lib/launch-2027.ts.
const item = LAUNCH_GROUPS.flatMap((g) => g.items).find((i) => i.id === 'trades-site');

export const metadata: Metadata = {
  title: 'Trades Websites, 2027 Launch Price — Parsons Digital',
  description: 'A website that gets your phone ringing, for roofers, plumbers, HVAC and electricians: $299 at launch, or 3 monthly payments of $105.',
  ...pageUrls('/2027/trades'),
};

export default function Page() {
  if (!item) notFound();
  return (
    <SingleOfferFlyer
      item={item}
      headline="A website that gets your phone ringing"
      intro="Built for roofers, plumbers, HVAC and electricians, with click-to-call on every page. Launch price for orders placed by June 30, 2027."
    />
  );
}
