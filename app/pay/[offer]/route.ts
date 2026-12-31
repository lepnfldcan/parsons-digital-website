import { NextResponse, type NextRequest } from 'next/server';
import { CHOICE_COOKIE, COUNTRY_HEADER, resolveCurrency } from '@/lib/currency';
import { stripeUrl } from '@/lib/pay';

/** Every Pay button comes through here: picks CAD or USD on the server, then sends the visitor to Stripe. */
export async function GET(request: NextRequest, { params }: { params: Promise<{ offer: string }> }) {
  const { offer } = await params;
  const { currency } = resolveCurrency({
    param: request.nextUrl.searchParams.get('currency'),
    choice: request.cookies.get(CHOICE_COOKIE)?.value,
    country: request.headers.get(COUNTRY_HEADER),
  });
  const url = stripeUrl(offer, currency);
  const response = NextResponse.redirect(url ?? new URL('/', request.url), 307);
  response.headers.set('Cache-Control', 'private, no-store');
  return response;
}
