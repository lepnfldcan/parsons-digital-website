export type ShopIconKey = 'tapgo' | 'getfound' | 'glowup' | 'shield' | 'landing' | 'quickfix';

export type ShopItem = {
  id: string;
  name: string;
  /** What's charged. With regularPrice set, this is the founding price. */
  price: string;
  /** Regular price, shown struck through next to the founding price. */
  regularPrice?: string;
  /** Who the founding price is for, shown under the price. */
  foundingNote?: string;
  /** Bundles show what the parts cost separately. */
  separately?: string;
  /** "What they get" — from the Mini-Services Menu doc. */
  tagline: string;
  icon: ShopIconKey;
  /** Accent used for the icon stage glow and hover ring. */
  accent: string;
  badge?: string;
  /** Bundle contents, shown as chips on the hero tile. */
  includes?: string[];
  /** Short, consolidated points for the flipped back (falls back to includes/tagline). */
  backPoints?: string[];
  /** Stripe Payment Link. The Order buttons go straight here. */
  stripeUrl: string;
  /** Animated "how it works" that plays inside the card's back. */
  explainer?: 'tapgo';
};

/**
 * Top 5 from the Mini-Services Menu, then Quick Fix. First item is the bestseller hero tile,
 * the next four fill the bento grid, and Quick Fix is the wide row underneath (see Shop.tsx).
 */
export const SHOP_ITEMS: ShopItem[] = [
  {
    id: 'tap-and-go',
    stripeUrl: 'https://buy.stripe.com/5kQ14oaisewP7DV7CefQI03',
    explainer: 'tapgo',
    name: 'The Tap & Go',
    price: '$79',
    separately: '$107',
    tagline: 'Branded QR + “tap to save me” contact page + WhatsApp link.',
    icon: 'tapgo',
    accent: '#22c3e6',
    includes: ['Branded QR code', '“Tap to save me” page', 'WhatsApp link'],
  },
  {
    id: 'get-found',
    // Empty until a $149 link exists (the old one charged $109), so the button opens WhatsApp.
    stripeUrl: '',
    // Was "Get Found". Renamed Dec 28, 2026 for businesses that already have a Google profile.
    name: 'Google Business Profile Optimization',
    price: '$149',
    tagline: 'Already on Google? I tune up your profile — details, categories, services, photos, hours and booking link — so more people find you and book.',
    backPoints: ['Details, categories and services', 'Photos, hours and booking link'],
    icon: 'getfound',
    accent: '#fbbc04',
  },
  {
    id: 'instagram-glow-up',
    stripeUrl: 'https://buy.stripe.com/7sYbJ29eo74n4rJ5u6fQI05',
    name: 'Instagram Glow-Up',
    price: '$69',
    tagline: 'Bio, highlights, profile photo crop, link page, pinned posts plan.',
    icon: 'glowup',
    backPoints: ['Bio + profile photo refresh', 'Matching highlight covers + link page', 'A simple pinned-posts plan'],
    accent: '#e1306c',
  },
  {
    id: 'the-shield',
    stripeUrl: 'https://buy.stripe.com/7sY28seyI3SbaQ72hUfQI06',
    name: 'The Shield',
    price: '$129',
    tagline: 'Security tune-up, passkeys everywhere, SIM PIN, breach check + staff safety rules.',
    icon: 'shield',
    backPoints: ['Security tune-up + breach check', 'Passkeys + SIM PIN on key accounts', 'One-page safety rules for staff'],
    accent: '#34d399',
  },
  {
    id: 'landing-page',
    stripeUrl: 'https://buy.stripe.com/5kQ28s1LW60j2jB7CefQI07',
    name: 'One-Page Landing Page',
    price: '$149',
    tagline: 'Single offer or promo page, mobile-first, with a form.',
    icon: 'landing',
    accent: '#60a5fa',
  },
  {
    id: 'quick-fix',
    // $27 launch link, until March 31, 2027 (then $49). The old $29 link is retired.
    stripeUrl: 'https://buy.stripe.com/5kQ14o1LW60jaQ709MfQI0k',
    name: 'Quick Fix',
    price: '$27',
    regularPrice: '$49',
    foundingNote: 'Launch price until March 31, then $49',
    tagline: 'I fix a broken booking link or button, a phone or text link that doesn’t work, or a wrong map or review link, usually done within 2 business days.',
    icon: 'quickfix',
    accent: '#ff8a3d',
    backPoints: ['A broken booking link or button', 'A phone or text link that doesn’t work', 'A wrong map or review link'],
  },
];

/** Shop items that get the wide row under the bento grid instead of a tile. */
export const WIDE_SHOP_ITEM_IDS = ['quick-fix'];

export type PowerUpGlyph = 'voice' | 'chat' | 'pin' | 'calendar' | 'chart' | 'signal' | 'wrench' | 'bubbles';

export type PowerUp = {
  id: string;
  label: string;
  price: string;
  /** Regular price, shown struck through next to a launch price. */
  regularPrice?: string;
  description: string;
  glyph: PowerUpGlyph;
  accent: string;
  /** Stripe Payment Link. Empty until the link exists: the row then opens WhatsApp. */
  stripeUrl: string;
};

/** Power-ups: work with a website or on their own. Labels, prices and descriptions carried over from the original section. */
export const ONE_TIME_POWER_UPS: PowerUp[] = [
  { id: 'voice', label: 'AI receptionist setup', price: '$199', regularPrice: '$499', description: 'Never miss a call. Answers, takes messages and books jobs 24/7. Then $149 a month.', glyph: 'voice', accent: '#22c3e6', stripeUrl: 'https://buy.stripe.com/aFabJ2fCM74n7DV09MfQI0p' },
  { id: 'chatbot', label: 'Website Chatbot', price: '$600', description: 'Answer the questions you get asked every day — automatically.', glyph: 'chat', accent: '#60a5fa', stripeUrl: 'https://buy.stripe.com/3cI00k62cdsL5vN3lYfQI0a' },
  { id: 'gbp-setup', label: 'GBP Setup', price: '$79', description: 'Get found in local search and Google Maps from day one.', glyph: 'pin', accent: '#f5b544', stripeUrl: 'https://buy.stripe.com/8x228s4Y8agz0btaOqfQI08' },
  { id: 'booking', label: 'Booking setup', price: '$99', regularPrice: '$199', description: 'Connect Calendly, Jane, or your preferred scheduler to your site.', glyph: 'calendar', accent: '#34d399', stripeUrl: 'https://buy.stripe.com/3cI8wQ2Q04Wfgarf4GfQI02' },
];

export const MONTHLY_POWER_UPS: PowerUp[] = [
  { id: 'gbp-monthly', label: 'GBP Management + Local SEO', price: '$150/mo', description: 'Active local SEO — posts, photos and ranking work. (The Care Plan keeps your profile current; this grows it.)', glyph: 'chart', accent: '#f5b544', stripeUrl: 'https://buy.stripe.com/9B66oIbmwagz6zR7CefQI0d' },
  { id: 'voice-monthly', label: 'AI receptionist monthly', price: '$149/mo', regularPrice: '$299/mo', description: 'Phone line, script updates, call log review and a monthly summary.', glyph: 'signal', accent: '#22c3e6', stripeUrl: 'https://buy.stripe.com/aFabJ2fCM74n7DV09MfQI0p' },
  { id: 'maintenance', label: 'Website Maintenance', price: '$100/mo', description: 'Content edits, dependency updates, uptime monitoring, priority support.', glyph: 'wrench', accent: '#ff7a6b', stripeUrl: 'https://buy.stripe.com/cNicN6ais74nbUb2hUfQI0e' },
  { id: 'chatbot-monthly', label: 'Chatbot Hosting', price: '$75/mo', description: 'Uptime, retraining when FAQs change, monthly usage report.', glyph: 'bubbles', accent: '#60a5fa', stripeUrl: 'https://buy.stripe.com/dRm6oI2Q01K30bt6yafQI0b' },
];
