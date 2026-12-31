import { NextResponse, type NextRequest } from 'next/server';
import { CHOICE_COOKIE, resolveCurrency } from '@/lib/currency';

/** A ?currency= link (flyer or cold email) sticks for later visits and pages. Pages stay static. */
export function proxy(request: NextRequest) {
  const response = NextResponse.next();
  const { chosen } = resolveCurrency({ param: request.nextUrl.searchParams.get('currency') });
  if (chosen) response.cookies.set(CHOICE_COOKIE, chosen, { path: '/', maxAge: 60 * 60 * 24 * 365, sameSite: 'lax' });
  return response;
}

export const config = { matcher: ['/', '/2027/:path*', '/terms'] };
