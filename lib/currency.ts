/**
 * Which currency a visitor pays in: same number, their currency. Canada pays CAD, everywhere else USD.
 * Order: ?currency= on the link, then an earlier ?currency= visit (cookie), then the country Vercel reads from their IP.
 */
export type Currency = 'usd' | 'cad';

/** Remembers a ?currency= link. */
export const CHOICE_COOKIE = 'pd-currency-choice';
export const COUNTRY_HEADER = 'x-vercel-ip-country';

const valid = (v?: string | null): Currency | null => {
  const c = v?.toLowerCase();
  return c === 'cad' || c === 'usd' ? c : null;
};

export function resolveCurrency(input: { param?: string | null; choice?: string | null; country?: string | null }) {
  const chosen = valid(input.param) ?? valid(input.choice);
  return { chosen, currency: chosen ?? (input.country === 'CA' ? ('cad' as const) : ('usd' as const)) };
}
