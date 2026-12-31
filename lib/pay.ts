/**
 * Everything the site sells through Stripe. Buttons point at /pay/<id>, which picks the currency on the server
 * (lib/currency.ts) and opens a checkout showing that one price.
 *
 * usd and cad are Stripe price IDs: the same number in each currency. An empty one sends the visitor to
 * /pay/unavailable instead of a checkout.
 * once: one payment. monthly: runs until cancelled. plan: a set number of monthly payments, then it stops
 * (app/api/stripe/webhook sets the end).
 */
type Offer = {
  usd: string;
  cad: string;
  /** Stripe coupon IDs applied for the buyer. If this exists, checkout won't open without one. */
  coupons?: { usd: string; cad: string };
} & ({ kind: 'once' | 'monthly' } | { kind: 'plan'; payments: number });

const OFFERS = {
  'quick-fix': { kind: 'once', usd: '', cad: '' },
  'booking-setup': { kind: 'once', usd: '', cad: '' },
  'google-profile-optimization': { kind: 'once', usd: '', cad: '' },
  'five-star-starter': { kind: 'once', usd: '', cad: '' },
  'get-booked': { kind: 'once', usd: '', cad: '' },
  'small-shop-site-monthly': { kind: 'plan', payments: 3, usd: '', cad: '' },
  'small-shop-site': { kind: 'once', usd: '', cad: '' },
  'trades-site-monthly': { kind: 'plan', payments: 3, usd: '', cad: '' },
  'trades-site': { kind: 'once', usd: '', cad: '' },
  'med-spa-site-monthly': { kind: 'plan', payments: 3, usd: '', cad: '' },
  'med-spa-site': { kind: 'once', usd: '', cad: '' },
  'care-plan': { kind: 'monthly', usd: '', cad: '', coupons: { usd: '', cad: '' } },
  'tap-and-go': { kind: 'once', usd: '', cad: '' },
  'the-shield': { kind: 'once', usd: '', cad: '' },
  'landing-page': { kind: 'once', usd: '', cad: '' },
  'chatbot': { kind: 'once', usd: '', cad: '' },
  'gbp-setup': { kind: 'once', usd: '', cad: '' },
  'gbp-monthly': { kind: 'monthly', usd: '', cad: '' },
  'chatbot-monthly': { kind: 'monthly', usd: '', cad: '' },
  'quick-launch-12-months': { kind: 'plan', payments: 12, usd: '', cad: '' },
  'quick-launch': { kind: 'once', usd: '', cad: '' },
  'professional-12-months': { kind: 'plan', payments: 12, usd: '', cad: '' },
  'professional': { kind: 'once', usd: '', cad: '' },
  'premium-12-months': { kind: 'plan', payments: 12, usd: '', cad: '' },
  'premium': { kind: 'once', usd: '', cad: '' },
} satisfies Record<string, Offer>;

export type PayId = keyof typeof OFFERS;
export const payHref = (id: PayId) => `/pay/${id}`;

export const getOffer = (id: string): Offer | null => (Object.hasOwn(OFFERS, id) ? OFFERS[id as PayId] : null);
