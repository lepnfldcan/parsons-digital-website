/**
 * 2027 founding-client launch: the offers on the /2027 flyers. Main site doesn't show these (lib/offers.ts).
 * Copy and prices: "Copy Review & Rewrite" (Dec 30, 2026).
 *
 * Each price is one number: Canadians pay it in CAD and US clients in USD, set up in Stripe.
 * pay holds the item's two Stripe Payment Links (USD, CAD). Without it, the button opens WhatsApp instead of a
 * checkout, so nobody pays an old price. Only add a link whose checkout charges exactly what the card says.
 */
import type { PayId } from '@/lib/pay';

export type LaunchItem = {
  id: string;
  name: string;
  /** One line on what they get. */
  tagline: string;
  /** What's charged. */
  price: string;
  /** Shown after the price, e.g. " first month". */
  period?: string;
  /** Lines under the price: which rate this is and what it becomes. */
  priceNotes: string[];
  /** Websites: pay in 3 monthly payments instead. */
  installment?: { amount: string; pay?: PayId };
  /** 50% deposit, shown on the checkout button. */
  deposit?: string;
  kind: 'One-time' | 'Monthly';
  /** Corner badge, e.g. "Recommended". */
  badge?: string;
  /** Section of /terms the card links to. */
  terms: string;
  /** Icon on the card. */
  icon: 'wrench' | 'star' | 'shop' | 'tool' | 'spark' | 'heart';
  /** Checkout button text. */
  cta: string;
  pay?: PayId;
  /** Short list of what's included, shown as ticks under the tagline. */
  includes?: string[];
  /** Small print under the price lines. */
  finePrint?: string;
  /** Separate services named in the small print, each with its own link (WhatsApp until stripeUrl exists). */
  extras?: { name: string; price: string; pay?: PayId }[];
  /** Highlight this card. */
  featured?: boolean;
  /** Link to an example build (sites only). */
  exampleUrl?: string;
};

export type LaunchGroup = { id: string; title: string; intro: string; note?: string; items: LaunchItem[]; askLine?: { text: string; link: string; after: string; product: string } };

export const LAUNCH_GROUPS: LaunchGroup[] = [
  {
    id: 'quick-wins',
    title: 'Quick wins',
    intro: 'Small jobs that pay off fast.',
    items: [
      {
        id: 'quick-fix',
        kind: 'One-time',
        icon: 'wrench',
        name: 'Quick Fix',
        tagline: 'A broken booking link, button, phone or map link is quietly turning customers away. I fix one thing, usually within 2 business days — fixed, or you don’t pay. The $27 comes off any bigger job in the next 30 days.',
        price: '$27',
        priceNotes: ['January launch price, normally $49', 'First 10 fixes'],
        terms: 'one-time',
        cta: 'Buy now',
        // Turn these off in Stripe on Jan 31, 2027 or after 10 sales.
        pay: 'quick-fix',
        featured: true,
      },
      {
        id: 'get-booked',
        kind: 'One-time',
        badge: 'Recommended',
        icon: 'star',
        name: 'Get Booked bundle',
        tagline: 'Everything a customer needs to find you, trust you and book: online booking wired into your site and Google profile, your Google Business Profile optimized, and a Five-Star review system (countertop QR stand at cost, review requests done properly — every customer asked, no gating, no incentives).',
        price: '$249',
        priceNotes: ['Founding rate, regular $349'],
        extras: [
          { name: 'Booking setup', price: '$129', pay: 'booking-setup' },
          { name: 'Google profile optimization', price: '$149', pay: 'google-profile-optimization' },
          { name: 'Five-Star Starter', price: '$99 + stand at cost', pay: 'five-star-starter' },
        ],
        finePrint: 'Five-Star setup free when you join the Care Plan (stand at cost). Bundle price already includes the saving.',
        terms: 'one-time',
        cta: 'Buy now',
        pay: 'get-booked',
      },
    ],
  },
  {
    id: 'websites',
    title: 'New websites',
    intro: 'A fresh, fast site with one round of changes. Your domain stays in your name, and the site is yours once paid in full. Keep it looked after with the Care Plan — first month $27.',
    note: 'Need something fully custom? Custom builds start at $1,200 on my main site.',
    items: [
      {
        id: 'small-shop-site',
        kind: 'One-time',
        icon: 'shop',
        name: 'Small-shop site',
        tagline: 'A simple site for cafés, salons, boutiques and other small shops.',
        includes: ['3 pages', 'Your hours, map and contact details', 'Set up so customers can find you on Google'],
        price: '$349',
        priceNotes: ['Founding rate, regular $499'],
        installment: { amount: '$129', pay: 'small-shop-site-monthly' },
        deposit: '$174.50',
        terms: 'one-time',
        cta: 'Start my site',
        pay: 'small-shop-site',
        exampleUrl: '/previews/example-day-spa/',
      },
      {
        id: 'trades-site',
        kind: 'One-time',
        icon: 'tool',
        name: 'Trades site',
        tagline: 'A 5-page site built to get your phone ringing, with click-to-call on every page — for roofers, plumbers, HVAC and electricians.',
        includes: ['Pages for your services and the areas you serve', 'A quote request form', 'Set up so customers can find you on Google'],
        price: '$499',
        priceNotes: ['Founding rate, regular $699'],
        installment: { amount: '$183', pay: 'trades-site-monthly' },
        deposit: '$249.50',
        terms: 'one-time',
        cta: 'Start my site',
        pay: 'trades-site',
        featured: true,
      },
      {
        id: 'med-spa-site',
        kind: 'One-time',
        icon: 'spark',
        name: 'Med spa site',
        tagline: 'A polished, premium site for med spas and aesthetic clinics, built to turn visits into bookings.',
        includes: ['Up to 8 pages, one for each treatment', 'Online booking connected', 'Before-and-after gallery'],
        price: '$749',
        priceNotes: ['Founding rate, regular $899'],
        installment: { amount: '$275', pay: 'med-spa-site-monthly' },
        deposit: '$374.50',
        terms: 'one-time',
        cta: 'Start my site',
        pay: 'med-spa-site',
        exampleUrl: '/previews/example-medspa/',
      },
    ],
  },
  {
    id: 'monthly',
    title: 'Every month',
    intro: 'Ongoing help, billed monthly. No annual lock-in.',
    items: [
      {
        id: 'care-plan',
        kind: 'Monthly',
        icon: 'heart',
        name: 'Care Plan',
        tagline: 'Your website and Google profile, looked after every month.',
        includes: [
          'Managed hosting, security updates and backups — your domain stays in your name',
          'Small edits each month (up to 30 minutes)',
          'Google Business Profile kept current',
          'Review replies done for you',
          'Help getting new reviews (review link and QR code)',
          'A one-line monthly report',
        ],
        price: '$27',
        period: ' first month',
        priceNotes: ['Then $49/mo founding rate (regular $69/mo)', 'Cancel any time after month 3'],
        terms: 'care-plan',
        cta: 'Start Care Plan',
        // The prefilled code makes the first month $27.
        pay: 'care-plan',
        featured: true,
      },
    ],
    askLine: { text: 'Missing calls while you’re busy?', link: 'Ask me about the AI receptionist', after: ' — it answers, takes messages and books jobs around the clock.', product: 'the AI receptionist' },
  },
];

export const launchItem = (id: string) => LAUNCH_GROUPS.flatMap((g) => g.items).find((i) => i.id === id);
