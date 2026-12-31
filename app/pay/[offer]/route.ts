import { NextResponse, type NextRequest } from 'next/server';
import { checkoutParams } from '@/lib/checkout';
import { CHOICE_COOKIE, COUNTRY_HEADER, resolveCurrency } from '@/lib/currency';
import { getOffer } from '@/lib/pay';
import { getStripe } from '@/lib/stripe';

function redirect(url: string | URL) {
  const response = NextResponse.redirect(url, 303);
  response.headers.set('Cache-Control', 'private, no-store');
  return response;
}

/** Where "back" on the checkout goes: the page they came from, if it's one of ours. */
function cameFrom(request: NextRequest) {
  const { origin } = request.nextUrl;
  const referer = request.headers.get('referer');
  if (referer && URL.canParse(referer)) {
    const url = new URL(referer);
    if (url.origin === origin && !url.pathname.startsWith('/pay')) return `${origin}${url.pathname}`;
  }
  return `${origin}/`;
}

/** Every Pay button comes through here: picks CAD or USD on the server, then opens a Stripe checkout with that price. */
export async function GET(request: NextRequest, { params }: { params: Promise<{ offer: string }> }) {
  const { offer } = await params;
  const { origin } = request.nextUrl;
  if (!getOffer(offer)) return redirect(new URL('/', origin));

  // Browsers sometimes load links early. Only a real visit should open a checkout.
  if (/prefetch|prerender/i.test(request.headers.get('sec-purpose') ?? request.headers.get('purpose') ?? '')) {
    return new NextResponse(null, { status: 204, headers: { 'Cache-Control': 'private, no-store' } });
  }

  const { currency } = resolveCurrency({
    param: request.nextUrl.searchParams.get('currency'),
    choice: request.cookies.get(CHOICE_COOKIE)?.value,
    country: request.headers.get(COUNTRY_HEADER),
  });

  try {
    const session = checkoutParams(offer, currency, { success: `${origin}/order-confirmed`, cancel: cameFrom(request) });
    if (!session) throw new Error('no price set');
    const { url } = await getStripe().checkout.sessions.create(session);
    if (!url) throw new Error('Stripe returned no address');
    return redirect(url);
  } catch (error) {
    console.error(`Checkout failed for ${offer} (${currency}):`, error instanceof Error ? error.message : 'unknown error');
    return redirect(new URL('/pay/unavailable', origin));
  }
}
