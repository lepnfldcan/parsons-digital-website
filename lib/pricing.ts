/**
 * Website tiers — the founding rate is what's charged; the regular price is shown struck through.
 * The Stripe link takes the 50% deposit; the rest is due when the site goes live.
 * `monthly` is the pay-monthly option: 24 months, hosting and the care plan included.
 * DRAFT prices, not yet approved and no Stripe subscription exists yet.
 */
export const PAY_MONTHLY = { months: 24, label: 'hosting and care plan included' } as const;

export const WEBSITE_TIERS = {
  quickLaunch: { name: 'Quick Launch', price: '$1,200', regularPrice: '$1,899', deposit: '$600', monthly: '$99', stripeUrl: 'https://buy.stripe.com/28E00k1LW1K3gare0CfQI0h' },
  professional: { name: 'Professional', price: '$2,400', regularPrice: '$3,500', deposit: '$1,200', monthly: '$149', stripeUrl: 'https://buy.stripe.com/fZu14o62cgEXcYf9KmfQI0i' },
  premium: { name: 'Premium', price: '$3,800', regularPrice: '$5,500', deposit: '$1,900', monthly: '$199', stripeUrl: 'https://buy.stripe.com/3cI7sM76g1K32jBaOqfQI0j' },
} as const;
