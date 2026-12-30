/**
 * The main site and the 2027 launch are separate (Liam, Dec 30, 2026): launch deals live only on the /2027 flyers
 * (lib/launch-2027.ts). The main site links to the flyer but shows none of its offers or prices.
 */

/** Shop item and power-up ids (lib/shop.ts) that are sold on the flyer, so the main site leaves them out. */
const FLYER_ONLY = ['quick-fix', 'booking', 'voice', 'voice-monthly'];

/** Hidden everywhere: Website Maintenance $100/mo and Instagram Glow-Up, on Liam's word, Dec 28, 2026. */
const HIDDEN_OFFERS = ['maintenance', 'instagram-glow-up'];

/** The offers the main site shows (Shop, Power-ups, contact form). */
export const onMainSite = <T extends { id: string }>(xs: T[]) => xs.filter((x) => !FLYER_ONLY.includes(x.id) && !HIDDEN_OFFERS.includes(x.id));
