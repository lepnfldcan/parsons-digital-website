/** Website tiers — the founding rate is what's charged; the regular price is shown struck through. */
export const WEBSITE_TIERS = {
  quickLaunch: { name: 'Quick Launch', price: '$1,200', regularPrice: '$1,899' },
  professional: { name: 'Professional', price: '$2,400', regularPrice: '$3,500' },
  premium: { name: 'Premium', price: '$3,800', regularPrice: '$5,500' },
} as const;
