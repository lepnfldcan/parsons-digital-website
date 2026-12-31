/**
 * Every Stripe Payment Link: [USD, CAD], the same number in each currency (Stripe Build 1, Dec 30, 2026).
 * Buttons point at /pay/<id>, which picks the currency on the server (lib/currency.ts).
 */
const LINKS = {
  'quick-fix': ['8x228sduEewPaQ7bSufQI0w', 'aFa4gA4Y84Wf0bt7CefQI15'],
  'booking-setup': ['8x28wQfCMgEX3nFaOqfQI0z', 'bJe5kE9eoewP1fx7CefQI18'],
  'google-profile-optimization': ['fZubJ28akfAT3nF8GifQI0B', '00w4gA76g4Wf1fx3lYfQI1a'],
  'five-star-starter': ['5kQ7sM8akagzbUb8GifQI0D', '4gM00k4Y874ne2jbSufQI1c'],
  'get-booked': ['3cIbJ276g4Wf3nFe0CfQI0F', 'eVqeVe9eoewP9M31dQfQI1e'],
  'small-shop-site-monthly': ['5kQ6oI2Q088r6zRcWyfQI0W', 'aFacN69eo3Sb0btf4GfQI1u'],
  'small-shop-site': ['fZu3cw62c1K39M34q2fQI0H', '9B6eVe9eo4WfbUbbSufQI1g'],
  'trades-site-monthly': ['9B6eVe3U4agz2jB9KmfQI0X', '6oUeVecqAcoH1fx4q2fQI1v'],
  'trades-site': ['7sYaEY0HSbkD4rJ09MfQI0J', 'eVqbJ2duE74ngar1dQfQI1h'],
  'med-spa-site-monthly': ['6oUaEY76g88r4rJ7CefQI0Y', '14AfZi2Q02O7cYff4GfQI1w'],
  'med-spa-site': ['7sYfZi4Y8ewP1fxf4GfQI0K', '00weVe1LW88r8HZ2hUfQI1i'],
  'care-plan': ['aFa6oIbmw3Sb2jB4q2fQI0U?prefilled_promo_code=CARE27', 'dRmdRacqA60jf6n7CefQI1s?prefilled_promo_code=CARE27CAD'],
  'tap-and-go': ['5kQ4gAfCMdsL4rJ1dQfQI2j', 'fZu14obmw0FZbUb4q2fQI2o'],
  'the-shield': ['eVq00kcqA1K3bUb09MfQI2k', 'fZueVe2Q0coH6zR1dQfQI2p'],
  'landing-page': ['8x2bJ24Y84Wfgar5u6fQI2l', 'bJeeVe0HSbkD3nFf4GfQI2q'],
  'chatbot': ['bJe14o8ak3Sb4rJ6yafQI2m', 'fZu28sbmwdsL8HZbSufQI2r'],
  'gbp-setup': ['bJe4gA0HSbkD6zR9KmfQI2n', 'bJe8wQ3U4fAT4rJf4GfQI2s'],
  'gbp-monthly': ['aFacN6fCMewP6zRbSufQI2t', '7sY9AU62c2O7aQ74q2fQI2v'],
  'chatbot-monthly': ['7sY28seyIcoHf6ncWyfQI2u', 'eVq5kEais1K39M309MfQI2w'],
  'quick-launch-12-months': ['14A28s0HSdsL3nFaOqfQI1Y', '8x2aEYaisgEXgar5u6fQI2f'],
  'quick-launch': ['fZufZi3U49cvaQ7g8KfQI1x', 'dRmeVe76gagz4rJf4GfQI1Q'],
  'professional-12-months': ['7sY00k62cfATf6n5u6fQI1Z', '6oU28s8ak2O7bUbbSufQI2e'],
  'professional': ['7sY6oIduEcoH9M34q2fQI1z', '9B6eVe62ccoHcYf09MfQI1R'],
  'premium-12-months': ['7sY28s1LW88r8HZ7CefQI20', '7sY28s9eo3SbbUb3lYfQI2d'],
  'premium': ['9B68wQaisfAT5vNcWyfQI1B', 'dRmeVe62c74n2jB7CefQI1U'],
} as const;

export type PayId = keyof typeof LINKS;
export const payHref = (id: PayId) => `/pay/${id}`;

export function stripeUrl(id: string, currency: 'usd' | 'cad') {
  if (!Object.hasOwn(LINKS, id)) return null;
  const [usd, cad] = LINKS[id as PayId];
  return `https://buy.stripe.com/${currency === 'cad' ? cad : usd}`;
}
