import type Stripe from 'stripe';
import type { Currency } from '@/lib/currency';
import { getOffer } from '@/lib/pay';

/** The checkout for one offer in one currency, or null if the offer isn't set up. */
export function checkoutParams(
  id: string,
  currency: Currency,
  urls: { success: string; cancel: string },
): Stripe.Checkout.SessionCreateParams | null {
  const offer = getOffer(id);
  const price = offer?.[currency];
  if (!offer || !price) return null;
  // Never open a checkout that would charge more than the page says.
  if (offer.coupons && !offer.coupons[currency]) return null;

  const metadata: Record<string, string> = { offer: id };
  if (offer.kind === 'plan') metadata.plan_payments = String(offer.payments);

  return {
    mode: offer.kind === 'once' ? 'payment' : 'subscription',
    line_items: [{ price, quantity: 1 }],
    // One price, no currency choice.
    adaptive_pricing: { enabled: false },
    ...(offer.coupons ? { discounts: [{ coupon: offer.coupons[currency] }] } : {}),
    billing_address_collection: 'required',
    name_collection: { individual: { enabled: true }, business: { enabled: true } },
    custom_fields: [
      {
        key: 'gsthst',
        label: { type: 'custom', custom: 'GST/HST number (Canadian businesses if registered)' },
        type: 'text',
        optional: true,
      },
    ],
    consent_collection: { terms_of_service: 'required' },
    metadata,
    ...(offer.kind === 'once'
      ? { customer_creation: 'always' as const, payment_intent_data: { metadata } }
      : { subscription_data: { metadata } }),
    success_url: urls.success,
    cancel_url: urls.cancel,
  };
}
