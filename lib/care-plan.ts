/** Copy from the "Parsons Digital care plan copy" doc. Prices in USD. */
export const CARE_PLAN = {
  id: 'care-plan',
  name: 'Website and Google care plan',
  heading: 'Keep your website and Google profile working, every month',
  intro:
    'A fix solves today’s problem. The care plan keeps your site and Google profile in good shape after that, so new customers can always find you, book with you and trust what they see.',
  includes: [
    'Hosting and security updates for your website',
    'Small edits each month, like new hours, prices, photos or text (up to 30 minutes a month)',
    'Google Business Profile care: hours, photos and updates kept current',
    'Replies to your Google reviews, written in your voice',
    'Help getting new reviews, with a review link and QR code you can share',
  ],
  price: '$69',
  regularPrice: '$99',
  period: '/mo',
  terms:
    'USD a month for your first 6 months, for the first 10 clients. After that, $99 USD a month. You can cancel any time. Prices are subject to change.',
  stripeUrl: 'https://buy.stripe.com/6oU00k76ggEX8HZ09MfQI0g',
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
  terms:
    'USD one-time setup for the first 10 clients, plus the cost of the stand. The follow-up messages continue as part of the care plan.',
  stripeUrl: 'https://buy.stripe.com/aFadRa62c74nf6n2hUfQI0f',
} as const;
