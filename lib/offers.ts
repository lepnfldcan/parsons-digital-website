/**
 * The full range (Quick Launch / Professional / Premium tiers and pay-monthly builds, Shop tiles, Power-ups)
 * shows alongside the 2027 launch specials (lib/launch-2027.ts, also on /2027).
 * Liam's call (Dec 28, 2026): the launch menu is a selection of quick wins and starter builds, not the whole price list.
 * Set to false to show only the launch menu.
 */
export const SHOW_LEGACY_OFFERS = true;

/**
 * Items sold in the launch menu. The Shop and Power-ups leave these out so each offer appears once, at one price.
 * Shop item ids and power-up ids from lib/shop.ts.
 */
export const IN_LAUNCH_MENU = ['quick-fix', 'booking', 'voice', 'voice-monthly'];
