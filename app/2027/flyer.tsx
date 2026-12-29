// Shared parts of the /2027 flyers (the full launch menu and the single-offer pages).
import type { CSSProperties, ReactNode } from 'react';
import Link from 'next/link';
import { Anton, Archivo } from 'next/font/google';
import { LAUNCH, type LaunchItem } from '@/lib/launch-2027';
import { askLink } from '@/components/order/AskWhatsApp';

const anton = Anton({ variable: '--font-anton', subsets: ['latin'], weight: '400', fallback: ['Impact', 'sans-serif'] });
const archivo = Archivo({ variable: '--font-archivo', subsets: ['latin'], weight: ['400', '700', '800'] });

/**
 * Flyer colours. Liam chose red and white (Dec 28, 2026).
 */
const PALETTES = {
  redCream: {
    bg: '#f6ecdc', band: '#c8202a', bandInk: '#fbf3e4', hero: '#fbf3e4', heroInk: '#2a2626', ink: '#2a2626', line: '#2a2626',
    tag: '#c8202a', tagInk: '#fbf3e4', tile: '#2a2626', tileInk: '#fbf3e4', hotTile: '#c8202a', hotTileInk: '#fbf3e4',
    save: '#2a2626', saveInk: '#fbf3e4', hotSave: '#f2c14e', hotSaveInk: '#2a2626', btn: '#2a2626', btnInk: '#fbf3e4',
    btnHover: '#c8202a', card: '#fffaf2', muted: '#5b524c', yr: '#c8202a',
  },
  redWhite: {
    bg: '#ffffff', band: '#c8202a', bandInk: '#ffffff', hero: '#ffffff', heroInk: '#1c1c1c', ink: '#1c1c1c', line: '#1c1c1c',
    tag: '#c8202a', tagInk: '#ffffff', tile: '#1c1c1c', tileInk: '#ffffff', hotTile: '#c8202a', hotTileInk: '#ffffff',
    save: '#1c1c1c', saveInk: '#ffffff', hotSave: '#ffffff', hotSaveInk: '#c8202a', btn: '#1c1c1c', btnInk: '#ffffff',
    btnHover: '#c8202a', card: '#ffffff', muted: '#555555', yr: '#c8202a',
  },
  blackLime: {
    bg: '#ededea', band: '#111111', bandInk: '#c6f432', hero: '#111111', heroInk: '#ffffff', ink: '#111111', line: '#111111',
    tag: '#c6f432', tagInk: '#111111', tile: '#111111', tileInk: '#ffffff', hotTile: '#c6f432', hotTileInk: '#111111',
    save: '#111111', saveInk: '#c6f432', hotSave: '#111111', hotSaveInk: '#c6f432', btn: '#111111', btnInk: '#ffffff',
    btnHover: '#3a3a3a', card: '#ffffff', muted: '#4a4a48', yr: '#c6f432',
  },
} as const;
const ACTIVE: keyof typeof PALETTES = 'redWhite';
export const C = PALETTES[ACTIVE];


const ICONS: Record<LaunchItem['icon'], string> = {
  wrench: 'M14.7 6.3a4 4 0 0 0-5.4 5.4L4 17l3 3 5.3-5.3a4 4 0 0 0 5.4-5.4l-2.5 2.5-2.4-.6-.6-2.4z',
  cal: 'M5 6h14v13H5zM5 10h14M9 3v4M15 3v4',
  star: 'M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z',
  shop: 'M4 9l1.5-5h13L20 9M4 9h16v11H4zM9 20v-6h6v6',
  tool: 'M3 21l7-7M14 4l6 6-4 1-3 3-3-3 3-3zM6 15l3 3',
  spark: 'M12 3v5M12 16v5M3 12h5M16 12h5M6 6l3 3M15 15l3 3M18 6l-3 3M9 15l-3 3',
  heart: 'M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z',
  phone: 'M6 3h4l1.5 5-2.5 1.5a11 11 0 0 0 5.5 5.5L16 12.5l5 1.5v4a2 2 0 0 1-2 2A16 16 0 0 1 4 5a2 2 0 0 1 2-2z',
};

export const BURST =
  'polygon(50% 0,61% 12%,75% 4%,79% 19%,95% 18%,90% 33%,100% 45%,88% 55%,96% 70%,80% 73%,78% 89%,63% 84%,50% 100%,37% 84%,22% 89%,20% 73%,4% 70%,12% 55%,0 45%,10% 33%,5% 18%,21% 19%,25% 4%,39% 12%)';

export const display: CSSProperties = { fontFamily: 'var(--font-anton), Impact, sans-serif', fontWeight: 400 };

export function Card({ item, hideTagline = false }: { item: LaunchItem; hideTagline?: boolean }) {
  const hot = !!item.featured;
  const monthly = item.period === '/mo';
  const href = item.stripeUrl || askLink(item.name);
  return (
    <article className="relative flex flex-col" style={{ background: C.card, border: `2px solid ${C.line}` }}>
      {item.save && (
        <span
          className="absolute top-2.5 -left-1.5 px-2.5 py-1 text-[14px] font-extrabold"
          style={{ background: hot ? C.hotSave : C.save, color: hot ? C.hotSaveInk : C.saveInk }}
        >
          {item.save}
        </span>
      )}
      <div className="h-[110px] grid place-items-center" style={{ background: hot ? C.hotTile : C.tile, color: hot ? C.hotTileInk : C.tileInk }}>
        <svg width="54" height="54" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d={ICONS[item.icon]} />
        </svg>
      </div>
      <div className="flex flex-col gap-2 flex-1 px-4 pt-3.5 pb-4">
        <span
          className="self-start text-[11px] font-extrabold uppercase tracking-[0.08em] px-2 py-0.5"
          style={monthly ? { background: C.ink, color: C.bg } : { border: `1.5px solid ${C.line}`, color: C.muted }}
        >
          {monthly ? 'Monthly' : 'One-time'}
        </span>
        <h3 className="m-0 text-[20px] leading-[1.15] font-extrabold">{item.name}</h3>
        {!hideTagline && <p className="m-0 text-[15px]" style={{ color: C.muted }}>{item.tagline}</p>}
        {item.includes && (
          <ul className="m-0 p-0 list-none flex flex-col gap-1 text-[14px]">
            {item.includes.map((x) => (
              <li key={x} className="flex gap-2"><span aria-hidden="true" style={{ color: C.tag }}>✓</span>{x}</li>
            ))}
          </ul>
        )}
        {item.exampleUrl && (
          <a href={item.exampleUrl} target="_blank" rel="noopener noreferrer" className="self-start text-[13.5px] font-bold underline underline-offset-2" style={{ color: C.ink }}>
            See an example &rarr;
          </a>
        )}
        <div className="mt-auto">
          <span
            className="inline-block text-[44px] leading-none pt-1.5 pb-1 px-3"
            style={{ ...display, background: C.tag, color: C.tagInk, clipPath: 'polygon(0 0,100% 0,100% 100%,10px 100%,0 calc(100% - 10px))' }}
          >
            {item.price}
            {item.period && <small className="text-[20px]">{item.period}</small>}
          </span>
          {item.regularPrice && (
            <p className="mt-2 m-0 text-[15px]" style={{ color: C.muted }}>
              Reg. <s className="font-bold"><span className="sr-only">Regular price </span>{item.regularPrice}</s>
            </p>
          )}
        </div>
        {item.note && <p className="m-0 text-[13.5px]">{item.note}</p>}
        {item.installment && (
          <p className="m-0 text-[13.5px] font-semibold">
            Or 3 monthly payments of {item.installment.amount}
            {item.installment.stripeUrl && <>{' '}<a href={item.installment.stripeUrl} className="underline underline-offset-2 font-semibold">Pay monthly</a></>}
          </p>
        )}
        <p className="m-0 text-[13.5px] font-bold">
          {item.billing}{' '}
          <Link href={`/terms#${item.terms}`} className="font-normal underline underline-offset-2" style={{ color: C.muted }}>Terms</Link>
        </p>
        {item.finePrint && <p className="m-0 text-[12px]" style={{ color: C.muted }}>{item.finePrint}</p>}
        <a
          href={href}
          className="launch-btn block text-center no-underline font-extrabold uppercase py-3 min-h-[44px]"
          style={{ background: C.btn, color: C.btnInk }}
          aria-label={item.stripeUrl ? `Buy ${item.name} for ${item.price}${item.period ?? ''}, pay securely with Stripe` : `Ask about ${item.name} on WhatsApp`}
        >
          {item.stripeUrl ? 'Buy now' : 'Ask on WhatsApp'}
        </a>
        {item.stripeUrl && (
          <a href={askLink(item.name)} className="block text-center text-[13.5px] font-semibold underline underline-offset-2" style={{ color: C.ink }}>
            Ask a question first on WhatsApp
          </a>
        )}
      </div>
    </article>
  );
}


/** Page frame for every flyer: fonts, colours, the red band on top, then How buying works and the fine print. */
export function FlyerShell({ children }: { children: ReactNode }) {
  return (
    <main
      className={`${anton.variable} ${archivo.variable} flex-1 pt-[72px] md:pt-[96px]`}
      style={{ background: `linear-gradient(#1e2530, #1e2530) top / 100% 96px no-repeat, ${C.bg}`, color: C.ink, fontFamily: 'var(--font-archivo), system-ui, sans-serif' }}
    >
      <style>{`.launch-btn:hover,.launch-btn:focus-visible{background:${C.btnHover}!important;outline:3px solid ${C.line};outline-offset:2px}`}</style>

      <div className="flex flex-wrap justify-between gap-2 px-[max(5vw,16px)] py-3.5 font-bold" style={{ background: C.band, color: C.bandInk }}>
        <span>Parsons Digital</span>
        <span>Launch prices January to June 2027</span>
      </div>

      {children}

      <section className="px-[max(5vw,16px)] py-7">
        <h2 className="m-0 mb-4 text-[clamp(30px,4vw,44px)] leading-none uppercase" style={display}>How buying works</h2>
        <ol className="grid gap-3.5 max-w-[1240px] md:grid-cols-3 list-none p-0 m-0">
          {[
            ['Pick and pay', 'Press Buy now. Stripe shows the price and terms—just check the box to agree before you pay.'],
            ['Get your receipt', 'Stripe emails your receipt, and I email you a welcome note with what happens next.'],
            ['I get to work', 'I message you the same business day for any logins I need. Want new text or photos? Send them within a week, or I launch with what you have and add them later.'],
          ].map(([t, d]) => (
            <li key={t} className="p-4" style={{ background: C.card, border: `2px solid ${C.line}` }}>
              <b className="block text-[18px] mb-1">{t}</b>
              <span className="text-[15px]" style={{ color: C.muted }}>{d}</span>
            </li>
          ))}
        </ol>
      </section>

      <p className="m-0 px-[max(5vw,16px)] pt-5 pb-9 text-[14px]" style={{ color: C.muted, background: C.card, borderTop: `6px solid ${C.line}` }}>
        Launch prices are for orders placed January 1 to {LAUNCH.ends}. Every checkout links the{' '}
        <Link href="/terms" className="underline underline-offset-2" style={{ color: C.ink }}>terms</Link> for that service. Questions first? Every card has a WhatsApp link.
      </p>
    </main>
  );
}

/**
 * One-offer flyer (for outreach emails): a headline, the price in the burst, that one card,
 * and a "See all services" button to the full /2027 flyer.
 */
export function SingleOfferFlyer({ item, headline, intro }: { item: LaunchItem; headline: string; intro: string }) {
  return (
    <FlyerShell>
      <header
        className="grid gap-6 items-center px-[max(5vw,16px)] py-[clamp(28px,5vw,64px)] md:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)]"
        style={{ background: C.hero, color: C.heroInk, borderBottom: `6px solid ${C.tag}` }}
      >
        <div>
          <p className="m-0 font-extrabold uppercase tracking-[0.08em] text-[15px]" style={{ color: C.tag }}>{LAUNCH.year} launch price</p>
          <h1 className="mt-2 mb-3 text-[clamp(40px,7vw,84px)] leading-[0.95] uppercase" style={display}>{headline}</h1>
          <p className="m-0 text-[17px] max-w-[46ch]">{intro}</p>
        </div>
        <div
          className="justify-self-center w-[min(300px,80vw)] aspect-square grid place-items-center text-center -rotate-[8deg]"
          style={{ background: C.tag, color: C.tagInk, clipPath: BURST }}
        >
          <div>
            <small className="font-extrabold text-[16px] uppercase">{item.name}</small>
            <b className="block text-[clamp(64px,12vw,110px)] leading-[0.9]" style={display}>{item.price}</b>
            <small className="font-extrabold text-[16px] uppercase">Until {LAUNCH.ends.replace(/, \d{4}$/, '')}</small>
          </div>
        </div>
      </header>

      <section className="px-[max(5vw,16px)] py-7">
        <div className="max-w-[420px] mx-auto">
          {/* The header already says what it is, so the card skips its tagline. */}
          <Card item={item} hideTagline />
          <Link
            href="/2027"
            className="launch-btn mt-4 block text-center no-underline font-extrabold uppercase py-3 min-h-[44px]"
            style={{ background: C.card, color: C.ink, border: `2px solid ${C.line}` }}
          >
            See all services →
          </Link>
        </div>
      </section>
    </FlyerShell>
  );
}
