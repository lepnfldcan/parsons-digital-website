import { LAUNCH_GROUPS } from '@/lib/launch-2027';
import { SHOW_LEGACY_OFFERS } from '@/lib/offers';

/**
 * Genie v1: rule-based. Pills and typed keywords map to a product tile or a section.
 * No AI calls, no API keys. Upgrade path: send unmatched text to an AI route later.
 */

export type GenieTarget =
  | { kind: 'tile'; id: string } // matches a shop item id (FlipTile flips it)
  | { kind: 'section'; id: string }; // matches a data-genie-section="…" element (glows)

export type GenieIntent = {
  id: string;
  pill: string;
  /** Hover glow: a single colour, or a gradient for brand-coloured pills (Google, Instagram). */
  glow: { color: string; gradient?: string };
  keywords: string[];
  reply: string;
  target: GenieTarget;
};

const LEGACY_INTENTS: GenieIntent[] = [
  { id: 'qr', glow: { color: '#22c3e6' }, pill: 'A QR code or contact card', keywords: ['qr', 'contact', 'business card', 'card', 'nfc', 'whatsapp', 'tap', 'vcard'], reply: 'Ooh, you want The Tap & Go. Let me show you.', target: { kind: 'tile', id: 'tap-and-go' } },
  { id: 'google', glow: { color: '#4285F4', gradient: 'linear-gradient(90deg, #4285F4, #EA4335, #FBBC05, #34A853)' }, pill: 'Get found on Google', keywords: ['google', 'maps', 'seo', 'search', 'found', 'review', 'gbp', 'business profile', 'rank'], reply: 'Get Found is made for that. Taking you there.', target: { kind: 'tile', id: 'get-found' } },
  { id: 'website', glow: { color: '#f5b544' }, pill: 'A new website', keywords: ['website', 'site', 'web', 'redesign', 'rebuild', 'build', 'pages'], reply: 'Custom websites start at $1,200. Here are the options.', target: { kind: 'section', id: 'websites' } },
  { id: 'landing', glow: { color: '#60a5fa' }, pill: 'A one-page landing page', keywords: ['landing', 'promo', 'one page', 'one-page', 'single page', 'offer', 'launch'], reply: 'A one-page landing page it is. Here you go.', target: { kind: 'tile', id: 'landing-page' } },
  { id: 'instagram', glow: { color: '#d62976', gradient: 'linear-gradient(45deg, #feda75, #fa7e1e, #d62976, #962fbf, #4f5bd5)' }, pill: 'Instagram help', keywords: ['instagram', 'insta', 'ig', 'social', 'bio', 'followers', 'highlights'], reply: 'Time for an Instagram Glow-Up. Showing you now.', target: { kind: 'tile', id: 'instagram-glow-up' } },
  { id: 'security', glow: { color: '#34d399' }, pill: 'Keep my accounts safe', keywords: ['secure', 'security', 'hack', 'hacked', 'password', 'scam', 'phishing', 'safe', 'protect'], reply: 'The Shield locks things down. Have a look.', target: { kind: 'tile', id: 'the-shield' } },
  { id: 'ai', glow: { color: '#ff7a6b' }, pill: 'AI receptionist or chatbot', keywords: ['ai', 'chatbot', 'chat bot', 'bot', 'receptionist', 'calls', 'phone', 'automate', 'automation'], reply: 'Those are Power-ups. They work with or without a website. Here they are.', target: { kind: 'section', id: 'power-ups' } },
  { id: 'booking', glow: { color: '#2dd4bf' }, pill: 'Online booking', keywords: ['book', 'booking', 'calendar', 'appointment', 'schedule', 'calendly'], reply: 'Booking is a Power-up, website or not. Taking you there.', target: { kind: 'section', id: 'power-ups' } },
];


// Launch prices come straight from lib/launch-2027.ts so Lelebot never quotes an old price.
const item = (id: string) => LAUNCH_GROUPS.flatMap((g) => g.items).find((x) => x.id === id)!;
const price = (id: string) => `${item(id).price}${item(id).period ?? ''}`;
const cheapestSite = LAUNCH_GROUPS.find((g) => g.id === 'websites')!.items.map((x) => x.price).sort((a, b) => Number(a.replace(/\D/g, '')) - Number(b.replace(/\D/g, '')))[0];

const LAUNCH_INTENTS: GenieIntent[] = [
  { id: 'fix', glow: { color: '#ff8a3d' }, pill: 'Fix something broken', keywords: ['fix', 'broken', 'not working', 'link', 'button', 'map', 'error', 'wrong'], reply: `Quick Fix sorts one broken link or button for ${price('quick-fix')} until March 31. Here it is.`, target: { kind: 'section', id: 'quick-fix' } },
  { id: 'website', glow: { color: '#f5b544' }, pill: 'A new website', keywords: ['website', 'site', 'web', 'redesign', 'rebuild', 'build', 'pages', 'salon', 'trades', 'spa'], reply: `Launch websites start at ${cheapestSite}. Here are the options.`, target: { kind: 'section', id: 'websites' } },
  { id: 'google', glow: { color: '#4285F4', gradient: 'linear-gradient(90deg, #4285F4, #EA4335, #FBBC05, #34A853)' }, pill: 'More Google reviews', keywords: ['google', 'review', 'reviews', 'stars', 'maps', 'gbp', 'business profile', 'found', 'qr'], reply: `Five-Star Starter gets you more Google reviews, ${price('five-star-starter')} plus the stand. Here it is.`, target: { kind: 'section', id: 'five-star-starter' } },
  { id: 'booking', glow: { color: '#2dd4bf' }, pill: 'Online booking', keywords: ['book', 'booking', 'calendar', 'appointment', 'schedule', 'calendly', 'jane'], reply: `Booking setup connects your booking tool to your site and Google profile for ${price('booking-setup')}. Here it is.`, target: { kind: 'section', id: 'booking-setup' } },
  { id: 'ai', glow: { color: '#ff7a6b' }, pill: 'An AI receptionist', keywords: ['ai', 'receptionist', 'calls', 'phone', 'missed calls', 'answering', 'automate', 'bot'], reply: `The AI receptionist answers your calls for ${price('ai-receptionist')} plus a $199 setup. Here it is.`, target: { kind: 'section', id: 'ai-receptionist' } },
  { id: 'care', glow: { color: '#22c3e6' }, pill: 'Monthly help with my site', keywords: ['care', 'maintenance', 'monthly', 'hosting', 'updates', 'edits', 'security', 'keep'], reply: `The care plan is ${price('care-plan')} for your first 3 months. Here it is.`, target: { kind: 'section', id: 'care-plan' } },
];

// With the full range showing: launch answers for what the launch menu sells, full-range answers for the rest.
const FULL_RANGE_IDS = ['qr', 'landing', 'security'];
const MIXED_INTENTS: GenieIntent[] = [
  ...LAUNCH_INTENTS.map((i) =>
    i.id === 'google' ? { ...i, keywords: ['review', 'reviews', 'stars', 'qr stand'] } :
    i.id === 'website' ? { ...i, reply: `Launch websites start at ${cheapestSite}, and custom builds start at $1,200. Here are the launch sites.` } : i,
  ),
  { id: 'gbp', glow: { color: '#fbbc04' }, pill: 'Improve my Google profile', keywords: ['business profile', 'google profile', 'gbp', 'optimize', 'optimise', 'optimization', 'maps', 'found', 'rank', 'seo', 'search'], reply: 'Google Business Profile Optimization tunes up the profile you already have. Have a look.', target: { kind: 'tile', id: 'get-found' } },
  ...LEGACY_INTENTS.filter((i) => FULL_RANGE_IDS.includes(i.id)),
];

export const GENIE_INTENTS: GenieIntent[] = SHOW_LEGACY_OFFERS ? MIXED_INTENTS : LAUNCH_INTENTS;

/** Best intent for free text, or null. Longest keyword match wins so "landing page" beats "page". */
export function matchIntent(text: string): GenieIntent | null {
  const q = ` ${text.toLowerCase().replace(/[^a-z0-9\s-]/g, ' ')} `;
  let best: { intent: GenieIntent; score: number } | null = null;
  for (const intent of GENIE_INTENTS) {
    for (const k of intent.keywords) {
      const hit = k.length <= 3 ? q.includes(` ${k} `) : q.includes(k);
      if (hit && (!best || k.length > best.score)) best = { intent, score: k.length };
    }
  }
  return best?.intent ?? null;
}
