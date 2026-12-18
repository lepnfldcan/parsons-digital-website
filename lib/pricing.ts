/**
 * Website tiers — the founding rate is what's charged; the regular price is shown struck through.
 * The Stripe link takes the 50% deposit; the rest is due when the site goes live.
 */
export const WEBSITE_TIERS = {
  quickLaunch: { name: 'Quick Launch', price: '$1,200', regularPrice: '$1,899', deposit: '$600', stripeUrl: 'https://buy.stripe.com/28E00k1LW1K3gare0CfQI0h' },
  professional: { name: 'Professional', price: '$2,400', regularPrice: '$3,500', deposit: '$1,200', stripeUrl: 'https://buy.stripe.com/fZu14o62cgEXcYf9KmfQI0i' },
  premium: { name: 'Premium', price: '$3,800', regularPrice: '$5,500', deposit: '$1,900', stripeUrl: 'https://buy.stripe.com/3cI7sM76g1K32jBaOqfQI0j' },
} as const;
