import type Stripe from 'stripe';
import { endAfterLastPayment } from '@/lib/payment-plan';
import { getStripe } from '@/lib/stripe';

/**
 * Stripe calls this after a checkout. For payment plans it sets the date billing stops.
 * An error answer makes Stripe try again, so a failure here is retried rather than lost.
 */
export async function POST(request: Request) {
  const secret = process.env.STRIPE_WEBHOOK_SECRET;
  const signature = request.headers.get('stripe-signature');
  if (!secret) {
    console.error('STRIPE_WEBHOOK_SECRET is not set');
    return new Response('Not set up', { status: 500 });
  }
  if (!signature) return new Response('Missing signature', { status: 400 });

  const body = await request.text();
  let event: Stripe.Event;
  try {
    event = await getStripe().webhooks.constructEventAsync(body, signature, secret);
  } catch {
    return new Response('Bad signature', { status: 400 });
  }

  if (event.type === 'checkout.session.completed') {
    const { metadata, subscription } = event.data.object;
    const payments = Number(metadata?.plan_payments);
    const id = typeof subscription === 'string' ? subscription : subscription?.id;
    if (id && Number.isInteger(payments) && payments > 0) {
      try {
        await endAfterLastPayment(getStripe(), id, payments);
      } catch (error) {
        console.error(`Could not set the end of plan ${id}:`, error instanceof Error ? error.message : 'unknown error');
        return new Response('Try again', { status: 500 });
      }
    }
  }
  return Response.json({ received: true });
}
