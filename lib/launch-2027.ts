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
  /** Websites: pay in 3 monthly payments instead. stripeUrl stays empty until the Stripe link exists. */
  installment?: { amount: string; stripeUrl?: string };
  /** Highlight this card. */
  featured?: boolean;
};

export type LaunchGroup = { id: string; title: string; intro: string; items: LaunchItem[] };

export const LAUNCH = {
  year: '2027',
  ends: 'June 30, 2027',
  quickFixLimit: 20,
} as const;

export const LAUNCH_GROUPS: LaunchGroup[] = [
  {
    id: 'quick-wins',
    title: 'Quick wins',
    intro: 'Small jobs that start bringing in customers this week.',
    items: [
      {
        id: 'quick-fix',
        billing: 'One-off payment. Nothing more to pay.',
        icon: 'wrench',
        save: 'Save $22',
        name: 'Quick Fix',
        tagline: 'One broken booking link, button, phone link or map link, fixed in about 48 hours.',
        price: '$27',
        regularPrice: '$49',
        note: 'For my first 20 clients. Canadian clients pay CA$27.',
        terms: 'one-time',
        stripeUrl: 'https://buy.stripe.com/5kQ14o1LW60jaQ709MfQI0k',
        featured: true,
      },
      {
        id: 'booking-setup',
        billing: 'One-off payment. Your booking tool’s own fees are yours.',
        icon: 'cal',
        save: 'Save $100',
        name: 'Booking setup',
        tagline: 'Your booking tool, like Calendly or Jane, connected to your site and Google profile.',
        price: '$99',
        regularPrice: '$199',
        note: 'Canadian clients pay CA$99.',
        terms: 'one-time',
        stripeUrl: 'https://buy.stripe.com/3cI8wQ2Q04Wfgarf4GfQI02',
      },
      {
        id: 'five-star-starter',
        billing: 'One-off setup, plus the stand at cost. Follow-ups run on the care plan.',
        icon: 'star',
        name: 'Five-Star Starter',
        tagline: 'A countertop review stand with a QR code, plus follow-ups that ask every customer for a Google review.',
        price: '$99',
        period: ' setup',
        note: 'Plus the cost of the stand. Canadian clients pay CA$99.',
        terms: 'one-time',
        stripeUrl: 'https://buy.stripe.com/aFadRa62c74nf6n2hUfQI0f',
      },
    ],
  },
  {
    id: 'websites',
    title: 'New websites',
    intro: 'A fresh, fast site with one round of changes, set up on hosting in your name.',
    items: [
      {
        id: 'small-shop-site',
        billing: 'The site is yours once paid in full.',
        installment: { amount: '$67' },
        icon: 'shop',
        save: 'Save $701',
        name: 'Small-shop site',
        tagline: '3 pages for salons, nail studios, massage and other small shops.',
        price: '$199',
        regularPrice: '$900',
        note: 'Canadian clients pay CA$199. Goes up to $399 on July 1.',
        terms: 'one-time',
        stripeUrl: 'https://buy.stripe.com/8x28wQ62cbkD1fx8GifQI0l',
      },
      {
        id: 'trades-site',
        billing: 'The site is yours once paid in full.',
        installment: { amount: '$100' },
        icon: 'tool',
        save: 'Save $1,201',
        name: 'Trades site',
        tagline: '5 pages with click-to-call buttons for roofers, plumbers, HVAC and electricians.',
        price: '$299',
        regularPrice: '$1,500',
        note: 'Canadian clients pay CA$299. Goes up to $599 on July 1.',
        terms: 'one-time',
        stripeUrl: 'https://buy.stripe.com/28E5kE8ak4Wfe2j09MfQI0m',
        featured: true,
      },
      {
        id: 'med-spa-site',
        billing: 'The site is yours once paid in full.',
        installment: { amount: '$167' },
        icon: 'spark',
        save: 'Save $1,901',
        name: 'Med spa site',
        tagline: 'A polished site for med spas and aesthetic clinics, built to turn visits into bookings.',
        price: '$499',
        regularPrice: '$2,400',
        note: 'Canadian clients pay CA$499. Goes up to $899 on July 1.',
        terms: 'one-time',
        stripeUrl: 'https://buy.stripe.com/8x228sfCM4Wf7DV1dQfQI0n',
      },
    ],
  },
  {
    id: 'monthly',
    title: 'Every month',
    intro: 'Ongoing help, billed monthly by Stripe. Cancel any time.',
    items: [
      {
        id: 'care-plan',
        billing: 'Monthly: $27 a month for your first 3 months, then $69 a month. No lock-in, cancel any time.',
        icon: 'heart',
        save: '3 months at $27',
        name: 'Website and Google care plan',
        tagline: 'Hosting, security, small edits, Google profile upkeep and replies to your reviews.',
        price: '$27',
        period: '/mo',
        regularPrice: '$69/mo',
        note: 'For your first 3 months. Canadian clients pay CA$27, then CA$69.',
        terms: 'care-plan',
        stripeUrl: 'https://buy.stripe.com/7sY7sM0HSgEXbUb8GifQI0o?prefilled_promo_code=LAUNCH27',
        featured: true,
      },
      {
        id: 'ai-receptionist',
        billing: 'Monthly: $149 a month plus a one-off $199 setup. No lock-in, cancel any time.',
        icon: 'phone',
        save: 'Save $150/mo',
        name: 'AI receptionist for trades',
        tagline: 'Answers your calls, takes messages and books jobs while you’re on the job.',
        price: '$149',
        period: '/mo',
        regularPrice: '$299/mo',
        note: 'Plus $199 setup (regular $499). Canadian clients pay CA$149 a month plus CA$199 setup.',
        terms: 'ai-receptionist',
        stripeUrl: 'https://buy.stripe.com/aFabJ2fCM74n7DV09MfQI0p',
      },
    ],
  },
];
