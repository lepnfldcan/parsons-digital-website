/**
 * Website tiers — the founding rate is what's charged; the regular price is shown struck through.
 * The pay links take the 50% deposit; the rest is due when the site goes live.
 * `monthly` is the pay-monthly option: 12 months, hosting and the Care Plan included.
 * Founding monthly price for the first 10 clients. 24-month plans are offered on request.
 * monthlyPay starts the subscription (the first month books the spot).
 */
export const PAY_MONTHLY = { months: 12 } as const;

export const WEBSITE_TIERS = {
  quickLaunch: { name: 'Quick Launch', price: '$1,200', regularPrice: '$1,899', deposit: '$600', monthly: '$149', monthlyPay: 'quick-launch-12-months', pay: 'quick-launch' },
  professional: { name: 'Professional', price: '$2,400', regularPrice: '$3,500', deposit: '$1,200', monthly: '$249', monthlyPay: 'professional-12-months', pay: 'professional' },
  premium: { name: 'Premium', price: '$3,800', regularPrice: '$5,500', deposit: '$1,900', monthly: '$349', monthlyPay: 'premium-12-months', pay: 'premium' },
} as const;
