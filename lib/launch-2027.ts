/**
 * 2027 founding-client launch: the offers on the /2027 flyers. Main site doesn't show these (lib/offers.ts).
 * Copy and prices: "Copy Review & Rewrite" (Dec 30, 2026).
 *
 * Each price is one number: Canadians pay it in CAD and US clients in USD, set up in Stripe.
 * stripeUrl is the item's Stripe Payment Link. While it's empty, the button opens WhatsApp instead of a checkout,
 * so nobody pays an old price. Only add a link whose checkout charges exactly what the card says.
 */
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
  installment?: { amount: string; stripeUrl?: string };
  kind: 'One-time' | 'Monthly';
  /** Corner badge, e.g. "Recommended". */
  badge?: string;
  /** Section of /terms the card links to. */
  terms: string;
  /** Icon on the card. */
  icon: 'wrench' | 'star' | 'shop' | 'tool' | 'spark' | 'heart';
  /** Checkout button text. */
  cta: string;
  stripeUrl: string;
  /** Short list of what's included, shown as ticks under the tagline. */
  includes?: string[];
  /** Small print under the price lines. */
  finePrint?: string;
  /** Highlight this card. */
  featured?: boolean;
  /** Link to an example build (sites only). */
  exampleUrl?: string;
};

export type LaunchGroup = { id: string; title: string; intro: string; items: LaunchItem[]; askLine?: { text: string; link: string; after: string; product: string } };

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
        // Same $27 link as before. Turn it off in Stripe on Jan 31, 2027 or after 10 sales.
        stripeUrl: 'https://buy.stripe.com/5kQ14o1LW60jaQ709MfQI0k',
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
        finePrint: 'Also available separately — booking setup $129, Google profile optimization $149, Five-Star Starter $99 + stand at cost (setup free with the Care Plan).',
        terms: 'one-time',
        cta: 'Buy now',
        stripeUrl: '',
      },
    ],
  },
  {
    id: 'websites',
    title: 'New websites',
    intro: 'A fresh, fast site with one round of changes. Your domain stays in your name, and the site is yours once paid in full. Keep it looked after with the Care Plan — first month $27.',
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
        installment: { amount: '$129' },
        terms: 'one-time',
        cta: 'Start my site',
        stripeUrl: '',
        exampleUrl: '/previews/rosewood-day-spa/',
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
        installment: { amount: '$183' },
        terms: 'one-time',
        cta: 'Start my site',
        stripeUrl: '',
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
        installment: { amount: '$275' },
        terms: 'one-time',
        cta: 'Start my site',
        stripeUrl: '',
        exampleUrl: '/previews/nulook-medspa/',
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
          'Managed hosting and security — your domain stays in your name',
          'Small edits each month (up to 30 minutes)',
          'Google Business Profile kept current',
          'Replies to your Google reviews',
          'Help getting new reviews (review link and QR code)',
        ],
        price: '$27',
        period: ' first month',
        priceNotes: ['Then $49/mo founding rate (regular $69/mo)', 'Cancel any time after month 3'],
        terms: 'care-plan',
        cta: 'Start Care Plan',
        // The old link charged $27 for 3 months, then $69, so it can't be used here.
        stripeUrl: '',
        featured: true,
      },
    ],
    askLine: { text: 'Missing calls while you’re busy?', link: 'Ask me about the AI receptionist', after: ' — it answers, takes messages and books jobs around the clock.', product: 'the AI receptionist' },
  },
];

export const launchItem = (id: string) => LAUNCH_GROUPS.flatMap((g) => g.items).find((i) => i.id === id);
