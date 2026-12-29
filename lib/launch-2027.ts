/**
 * 2027 launch menu: the prices on /launch-2027, January 1 to June 30, 2027.
 * Source: the "Parsons Digital pricing plan" doc (Dec 23, 2026).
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
  /** Short list of what's included, shown as ticks under the tagline. */
  includes?: string[];
  /** Limits, in small print under the billing line. */
  finePrint?: string;
  /** Websites: pay in 3 monthly payments instead. stripeUrl stays empty until the Stripe link exists. */
  installment?: { amount: string; stripeUrl?: string };
  /** Highlight this card. */
  featured?: boolean;
  /** Link to a live example build (sites only). */
  exampleUrl?: string;
};

export type LaunchGroup = { id: string; title: string; intro: string; items: LaunchItem[] };

export const LAUNCH = {
  year: '2027',
  ends: 'June 30, 2027',
  /** Quick Fix is $27 until this date, then $49. Every other launch price runs to `ends`. */
  quickFixEnds: 'March 31, 2027',
  quickFixEndsShort: 'March 31',
} as const;

export const LAUNCH_GROUPS: LaunchGroup[] = [
  {
    id: 'quick-wins',
    title: 'Quick wins',
    intro: 'Small jobs that pay off fast.',
    items: [
      {
        id: 'quick-fix',
        billing: 'One-off payment.',
        icon: 'wrench',
        save: 'Save $22',
        name: 'Quick Fix',
        tagline: 'A broken booking link, button, phone or map link is quietly turning customers away. I fix it in about 48 hours.',
        price: '$27',
        regularPrice: '$49',
        note: 'Until March 31, then $49.',
        terms: 'one-time',
        stripeUrl: 'https://buy.stripe.com/5kQ14o1LW60jaQ709MfQI0k',
        featured: true,
      },
      {
        id: 'booking-setup',
        billing: 'One-off payment. Any fees from your booking tool are billed by them, not me.',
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
        billing: 'One-off setup, plus the stand at cost. Nothing monthly; the Care Plan is a separate option.',
        icon: 'star',
        name: 'Five-Star Starter',
        tagline: 'Turn happy customers into Google reviews — a countertop QR stand, plus automated review requests switched on inside your own tools. Set up once, and it runs in the background for you.',
        price: '$99',
        period: ' setup',
        terms: 'one-time',
        stripeUrl: 'https://buy.stripe.com/aFadRa62c74nf6n2hUfQI0f',
      },
    ],
  },
  {
    id: 'websites',
    title: 'New websites',
    intro: 'A fresh, fast site with one round of changes, set up on hosting in your name. Keep it fresh with the Care Plan — $27/mo for your first 3 months.',
    items: [
      {
        id: 'small-shop-site',
        billing: 'The site is yours once paid in full.',
        installment: { amount: '$70' },
        icon: 'shop',
        save: 'Save $701',
        name: 'Small-shop site',
        tagline: 'A simple site for cafés, salons, boutiques and other small shops.',
        includes: ['3 pages', 'Your hours, map and contact details'],
        price: '$199',
        regularPrice: '$900',
        note: 'Goes up to $399 on July 1.',
        terms: 'one-time',
        stripeUrl: 'https://buy.stripe.com/8x28wQ62cbkD1fx8GifQI0l',
        exampleUrl: '/previews/rosewood-day-spa/',
      },
      {
        id: 'trades-site',
        billing: 'The site is yours once paid in full.',
        installment: { amount: '$105' },
        icon: 'tool',
        save: 'Save $1,201',
        name: 'Trades site',
        tagline: 'A 5-page site built to get your phone ringing — with click-to-call on every page — for roofers, plumbers, HVAC and electricians.',
        includes: ['Pages for your services and the areas you serve', 'A quote request form', 'Set up to get found on Google'],
        price: '$299',
        regularPrice: '$1,500',
        note: 'Goes up to $599 on July 1.',
        terms: 'one-time',
        stripeUrl: 'https://buy.stripe.com/28E5kE8ak4Wfe2j09MfQI0m',
        featured: true,
      },
      {
        id: 'med-spa-site',
        billing: 'The site is yours once paid in full.',
        installment: { amount: '$175' },
        icon: 'spark',
        save: 'Save $1,901',
        name: 'Med spa site',
        tagline: 'A polished, premium site for med spas and aesthetic clinics, built to turn visits into bookings.',
        includes: ['Up to 8 pages, with one for each treatment', 'Online booking connected', 'Before-and-after gallery'],
        price: '$499',
        regularPrice: '$2,400',
        note: 'Goes up to $899 on July 1.',
        terms: 'one-time',
        stripeUrl: 'https://buy.stripe.com/8x228sfCM4Wf7DV1dQfQI0n',
        exampleUrl: '/previews/nulook-medspa/',
      },
    ],
  },
  {
    id: 'monthly',
    title: 'Every month',
    intro: 'Ongoing help, billed monthly.',
    items: [
      {
        id: 'care-plan',
        billing: 'For your first 3 months, then $69/mo. No lock-in, cancel any time.',
        icon: 'heart',
        save: '3 months at $27',
        name: 'Care Plan',
        tagline: 'Your website and Google profile, looked after every month.',
        includes: [
          'Website hosting and security',
          'Small edits each month',
          'Google Business Profile kept current',
          'Replies to your Google reviews',
          'Help getting new reviews (review link and QR code)',
        ],
        finePrint: 'Edits up to 30 minutes a month.',
        price: '$27',
        period: '/mo',
        regularPrice: '$69/mo',
        terms: 'care-plan',
        stripeUrl: 'https://buy.stripe.com/7sY7sM0HSgEXbUb8GifQI0o?prefilled_promo_code=LAUNCH27',
        featured: true,
      },
      {
        id: 'ai-receptionist',
        billing: 'No lock-in, cancel any time.',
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
