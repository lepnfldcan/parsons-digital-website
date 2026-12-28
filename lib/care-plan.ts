/** Copy from the "Parsons Digital care plan copy" doc. Prices in USD. */
export const CARE_PLAN = {
  id: 'care-plan',
  name: 'Care Plan',
  heading: 'Keep your website and Google profile working, every month',
  intro:
    'A fix solves today’s problem. The Care Plan keeps your site and Google profile in good shape after that, so new customers can always find you, book with you and trust what they see.',
  includes: [
    'Hosting and security updates for your website',
    'Small edits each month, like new hours, prices, photos or text',
    'Google Business Profile care: hours, photos and updates kept current',
    'Replies to your Google reviews, written in your voice',
    'Help getting new reviews, with a review link and QR code you can share',
  ],
  price: '$27',
  regularPrice: '$69',
  period: '/mo',
  terms: 'a month for your first 3 months, then $69 a month. Cancel any time.',
  finePrint: 'Edits up to 30 minutes a month. Review replies up to 10 a month.',
  // $69/mo link; LAUNCH27 takes $42 off for the first 3 months (redeem by Jun 30, 2027).
  stripeUrl: 'https://buy.stripe.com/7sY7sM0HSgEXbUb8GifQI0o?prefilled_promo_code=LAUNCH27',
} as const;

export const FIVE_STAR_STARTER = {
  id: 'five-star-starter',
  name: 'Five-Star Starter',
  heading: 'Get more Google reviews, starting this week',
  intro:
    'Most happy customers mean to leave a review and then forget. Five-Star Starter makes it easy for every customer to leave one.',
  includes: [
    'A branded countertop stand with a QR code that opens your Google review page',
    'Automatic follow-up messages after each visit asking for a review, sent only to customers who agreed to hear from you',
  ],
  price: '$99',
  period: ' setup',
  terms: 'setup, plus the cost of the stand. Follow-ups keep running with the Care Plan.',
  stripeUrl: 'https://buy.stripe.com/aFadRa62c74nf6n2hUfQI0f',
} as const;
