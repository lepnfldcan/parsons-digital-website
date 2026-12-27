/**
 * 2027 launch menu: the prices on /launch-2027, January 1 to June 30, 2027.
 * Source: the "Parsons Digital pricing plan" doc (Dec 23, 2026). Prices in USD unless marked CA$.
 *
 * stripeUrl is the item's Stripe Payment Link (made Dec 27, 2026). If one is ever left empty,
 * the button opens WhatsApp with a question about that item instead of a checkout.
 */
export type LaunchItem = {
  id: string;
  name: string;
  /** One line on what they get. */
  tagline: string;
  /** Launch price, what's charged. */
  price: string;
  /** Shown after the price, e.g. "/mo" or " setup". */
  period?: string;
  /** Regular price, shown struck through. */
  regularPrice?: string;
  /** Small line under the price: who it's for or what it becomes. */
  note?: string;
  /** How it's billed, in plain words. Same wording as checkout, receipt and welcome email. */
  billing: string;
  /** Section of /terms the checkout links to. */
  terms: string;
  /** Icon on the card. */
  icon: 'wrench' | 'cal' | 'star' | 'shop' | 'tool' | 'spark' | 'heart' | 'phone';
  /** Short badge on the card, e.g. "Save $72". */
  save?: string;
  stripeUrl: string;
  /** Highlight this card. */
  featured?: boolean;
  /** Link to a live example build (sites only). */
  exampleUrl?: string;
  /** Small nudge line toward the care plan (sites only). */
  upsell?: string;
};

export type LaunchGroup = { id: string; title: string; intro: string; items: LaunchItem[] };

export const LAUNCH = {
  year: '2027',
  ends: 'June 30, 2027',
} as const;

export const LAUNCH_GROUPS: LaunchGroup[] = [
  {
    id: 'quick-wins',
    title: 'Quick wins',
    intro: 'Small fixes with a fast payoff — sorted in days, not weeks, so you stop losing customers to a site that is not pulling its weight.',
    items: [
      {
        id: 'quick-fix',
        billing: 'One-time payment — no subscription.',
        icon: 'wrench',
        save: 'Save $72',
        name: 'Quick Fix',
        tagline: 'A broken booking link, button, phone or map link is quietly turning customers away. I fix it in about 48 hours.',
        price: '$27',
        regularPrice: '$99',
        note: '$49 from July.',
        terms: 'one-time',
        stripeUrl: 'https://buy.stripe.com/5kQ14o1LW60jaQ709MfQI0k',
        featured: true,
      },
      {
        id: 'booking-setup',
        billing: 'One-time setup — no subscription.',
        icon: 'cal',
        save: 'Save $100',
        name: 'Booking setup',
        tagline: 'Got a booking tool like Calendly or Jane that is not on your website yet? I wire it into your site and Google profile so customers can book you in a click.',
        price: '$99',
        regularPrice: '$199',
        terms: 'one-time',
        stripeUrl: 'https://buy.stripe.com/3cI8wQ2Q04Wfgarf4GfQI02',
      },
      {
        id: 'five-star-starter',
        billing: 'One-time setup. Yours to keep — no subscription.',
        icon: 'star',
        name: 'Five-Star Starter',
        tagline: 'Turn happy customers into Google reviews — a countertop QR stand, plus automated review requests switched on inside your own tools. Set up once, and it runs in the background for you.',
        price: '$99',
        period: ' setup',
        note: 'Plus the QR stand at cost.',
        terms: 'one-time',
        stripeUrl: 'https://buy.stripe.com/aFadRa62c74nf6n2hUfQI0f',
      },
    ],
  },
  {
    id: 'websites',
    title: 'New websites',
    intro: 'A fast, modern site that makes you look established — built, launched and hosted in your name, with a round of changes included.',
    items: [
      {
        id: 'small-shop-site',
        billing: 'One-time payment. The site is yours once paid.',
        icon: 'shop',
        save: 'Save $701',
        name: 'Small-shop site',
        tagline: 'A polished 3-page site for salons, nail studios, massage and small shops — everything a new customer needs to pick you.',
        price: '$199',
        regularPrice: '$900',
        note: '$399 from July.',
        terms: 'one-time',
        stripeUrl: 'https://buy.stripe.com/8x28wQ62cbkD1fx8GifQI0l',
        exampleUrl: '/previews/rosewood-day-spa/',
        upsell: 'Keep it fresh with the care plan — $27/mo for your first 3 months.',
      },
      {
        id: 'trades-site',
        billing: 'One-time payment. The site is yours once paid.',
        icon: 'tool',
        save: 'Save $1,201',
        name: 'Trades site',
        tagline: 'A 5-page site built to get your phone ringing — with click-to-call on every page — for roofers, plumbers, HVAC and electricians.',
        price: '$299',
        regularPrice: '$1,500',
        note: '$599 from July.',
        terms: 'one-time',
        stripeUrl: 'https://buy.stripe.com/28E5kE8ak4Wfe2j09MfQI0m',
        upsell: 'Keep it fresh with the care plan — $27/mo for your first 3 months.',
        featured: true,
      },
      {
        id: 'med-spa-site',
        billing: 'One-time payment. The site is yours once paid.',
        icon: 'spark',
        save: 'Save $1,901',
        name: 'Med spa site',
        tagline: 'A refined site for med spas and aesthetic clinics, designed to turn browsers into booked treatments.',
        price: '$499',
        regularPrice: '$2,400',
        note: '$899 from July.',
        terms: 'one-time',
        stripeUrl: 'https://buy.stripe.com/8x228sfCM4Wf7DV1dQfQI0n',
        exampleUrl: '/previews/nulook-medspa/',
        upsell: 'Keep it fresh with the care plan — $27/mo for your first 3 months.',
      },
    ],
  },
  {
    id: 'monthly',
    title: 'Every month',
    intro: 'Hands-off upkeep that keeps your site and Google presence working for you — billed monthly, cancel any time.',
    items: [
      {
        id: 'care-plan',
        billing: 'For your first 3 months, then $69/mo. No lock-in, cancel any time.',
        icon: 'heart',
        save: '3 months at $27',
        name: 'Monthly Care Plan',
        tagline: 'I keep your site fast, secure and current — hosting, small edits, Google upkeep and review replies — so you never have to think about it.',
        price: '$27',
        period: '/mo',
        regularPrice: '$129/mo',
        terms: 'care-plan',
        stripeUrl: 'https://buy.stripe.com/7sY7sM0HSgEXbUb8GifQI0o?prefilled_promo_code=LAUNCH27',
        featured: true,
      },
      {
        id: 'ai-receptionist',
        billing: 'Monthly: $149 a month plus a one-time $199 setup. No lock-in, cancel any time.',
        icon: 'phone',
        save: 'Save $150/mo',
        name: 'AI receptionist',
        tagline: 'Stop missing calls while you’re busy — it answers, takes messages and books jobs around the clock. Built for trades, salons, clinics and anyone who can’t always pick up.',
        price: '$149',
        period: '/mo',
        regularPrice: '$299/mo',
        note: 'Plus $199 setup (regular $499).',
        terms: 'ai-receptionist',
        stripeUrl: 'https://buy.stripe.com/aFabJ2fCM74n7DV09MfQI0p',
      },
    ],
  },
];
