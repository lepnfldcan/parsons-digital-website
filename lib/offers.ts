/**
 * The full range (Quick Launch / Professional / Premium tiers and pay-monthly builds, Shop tiles, Power-ups)
 * shows alongside the 2027 launch specials (lib/launch-2027.ts, also on /2027).
 * Liam's call (Dec 28, 2026): the launch menu is a selection of quick wins and starter builds, not the whole price list.
 * Set to false to show only the launch menu.
 */
export const SHOW_LEGACY_OFFERS = true;

/** Shop item and power-up ids (lib/shop.ts) that are also sold in the launch menu. */
export const LAUNCH_MENU_OVERLAP = ['quick-fix', 'booking', 'voice', 'voice-monthly', 'care-plan'];

/**
 * Overlapping offers to leave out of the Shop and Power-ups. Empty for now: Liam wants everything shown (Dec 28, 2026).
 * To show each offer only once, set this to LAUNCH_MENU_OVERLAP.
 */
export const IN_LAUNCH_MENU: string[] = [];

/** Offers hidden everywhere (Shop, Power-ups, contact form). Kept in lib/shop.ts so they can come back. */
export const HIDDEN_OFFERS = ['maintenance', 'instagram-glow-up']; // Website Maintenance $100/mo and Instagram Glow-Up: hidden on Liam's word, Dec 28, 2026
