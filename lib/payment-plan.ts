import type Stripe from 'stripe';

/**
 * Makes a payment plan stop after its last payment (3, 12...).
 * Safe to run twice: Stripe re-sends a webhook when a try fails, and this picks up where it left off.
 */
export async function endAfterLastPayment(stripe: Stripe, subscriptionId: string, payments: number) {
  const subscription = await stripe.subscriptions.retrieve(subscriptionId);
  const existing = typeof subscription.schedule === 'string' ? subscription.schedule : subscription.schedule?.id;
  const schedule = existing
    ? await stripe.subscriptionSchedules.retrieve(existing)
    : await stripe.subscriptionSchedules.create(
        { from_subscription: subscriptionId },
        { idempotencyKey: `plan-${subscriptionId}` },
      );
  if (schedule.end_behavior === 'cancel') return;

  await stripe.subscriptionSchedules.update(schedule.id, {
    end_behavior: 'cancel',
    proration_behavior: 'none',
    phases: [
      {
        items: subscription.items.data.map((item) => ({ price: item.price.id, quantity: item.quantity ?? 1 })),
        start_date: schedule.phases[0].start_date,
        duration: { interval: 'month', interval_count: payments },
      },
    ],
  });
}
