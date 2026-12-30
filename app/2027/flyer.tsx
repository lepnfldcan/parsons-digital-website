// Shared parts of the /2027 flyers (the full launch menu and the single-offer pages).
import type { CSSProperties, ReactNode } from 'react';
import Link from 'next/link';
import { Anton, Archivo } from 'next/font/google';
import { type LaunchItem } from '@/lib/launch-2027';
import { askLink } from '@/components/order/AskWhatsApp';
import { payHref } from '@/lib/pay';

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
  gear: 'M10.19 5.24L10.42 2.53L13.58 2.53L13.81 5.24L15.50 5.94L17.57 4.18L19.82 6.43L18.06 8.50L18.76 10.19L21.47 10.42L21.47 13.58L18.76 13.81L18.06 15.50L19.82 17.57L17.57 19.82L15.50 18.06L13.81 18.76L13.58 21.47L10.42 21.47L10.19 18.76L8.50 18.06L6.43 19.82L4.18 17.57L5.94 15.50L5.24 13.81L2.53 13.58L2.53 10.42L5.24 10.19L5.94 8.50L4.18 6.43L6.43 4.18L8.50 5.94zM15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0z',
  star: 'M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z',
  shop: 'M4 9l1.5-5h13L20 9M4 9h16v11H4zM9 20v-6h6v6',
  wrench: 'M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94z',
  lotus: 'M12 20c-3-2.6-4.4-5.4-4.4-8.4S9 6 12 3.5c3 2.5 4.400 5.100 4.400 8.100S15 17.400 12 20zM7.700 9.600C6 8.700 4.400 8.400 2.800 8.500c.2 6 3.600 10.500 9.200 11.500 5.600-1 9-5.500 9.200-11.500-1.600-.1-3.200.2-4.900 1.100',
  heart: 'M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z',
};

export const BURST =
  'polygon(50% 0,61% 12%,75% 4%,79% 19%,95% 18%,90% 33%,100% 45%,88% 55%,96% 70%,80% 73%,78% 89%,63% 84%,50% 100%,37% 84%,22% 89%,20% 73%,4% 70%,12% 55%,0 45%,10% 33%,5% 18%,21% 19%,25% 4%,39% 12%)';

export const display: CSSProperties = { fontFamily: 'var(--font-anton), Impact, sans-serif', fontWeight: 400 };

export function Card({ item, hideTagline = false }: { item: LaunchItem; hideTagline?: boolean }) {
  const hot = !!item.featured;
  const monthly = item.kind === 'Monthly';
  const btn = 'launch-btn block w-full text-center no-underline font-extrabold uppercase py-3 min-h-[44px]';
  const btnStyle = { background: C.btn, color: C.btnInk };
  return (
    <article className="relative flex flex-col" style={{ background: C.card, border: `2px solid ${C.line}` }}>
      {item.badge && (
        <span
          className="absolute top-2.5 -left-1.5 px-2.5 py-1 text-[14px] font-extrabold"
          style={{ background: hot ? C.hotSave : C.tag, color: hot ? C.hotSaveInk : C.tagInk }}
        >
          {item.badge}
        </span>
      )}
      <div className="h-[110px] grid place-items-center" style={{ background: hot ? C.hotTile : C.tile, color: hot ? C.hotTileInk : C.tileInk }}>
        <svg width="54" height="54" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d={ICONS[item.icon]} fill={item.icon === 'star' ? 'currentColor' : 'none'} />
        </svg>
      </div>
      <div className="flex flex-col gap-2 flex-1 px-4 pt-3.5 pb-4">
        <span
          className="self-start text-[11px] font-extrabold uppercase tracking-[0.08em] px-2 py-0.5"
          style={monthly ? { background: C.ink, color: C.bg } : { border: `1.5px solid ${C.line}`, color: C.muted }}
        >
          {item.kind}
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
          {item.priceNotes.map((n, i) => (
            <p key={n} className={`${i ? 'mt-0.5' : 'mt-2'} mb-0 text-[14.5px] ${i ? '' : 'font-bold'}`}>{n}</p>
          ))}
        </div>
        {item.installment && (
          <>
            <p className="m-0 text-[13.5px] font-semibold">
              50% to start, 50% at launch. Or 3 monthly payments of {item.installment.amount} — hosting included while you pay.
              {item.installment.pay && (
                <>
                  {' '}
                  <a href={payHref(item.installment.pay)} rel="nofollow" className="underline underline-offset-2">
                    Pay monthly
                  </a>
                </>
              )}
            </p>
            <p className="m-0 text-[13.5px]" style={{ color: C.muted }}>Care Plan optional — first month $27. Hosting included with the Care Plan; other options in the terms.</p>
          </>
        )}
        <p className="m-0 text-[13.5px]">
          <Link href={`/terms#${item.terms}`} className="underline underline-offset-2" style={{ color: C.muted }}>Terms</Link>
        </p>
        {item.extras && (
          <p className="m-0 text-[12px]" style={{ color: C.muted }}>
            Also available separately:{' '}
            {item.extras.map((x, i) => (
              <span key={x.name}>
                {i > 0 && ', '}
                {x.pay ? (
                  <a href={payHref(x.pay)} rel="nofollow" className="font-bold underline underline-offset-2" style={{ color: C.ink }}>{x.name}</a>
                ) : (
                  <a href={askLink(x.name)} className="font-bold underline underline-offset-2" style={{ color: C.ink }}>{x.name}</a>
                )}{' '}
                {x.price}
              </span>
            ))}
            .
          </p>
        )}
        {item.finePrint && <p className="m-0 text-[12px]" style={{ color: C.muted }}>{item.finePrint}</p>}
        {item.pay ? (
          <>
            <a
              href={payHref(item.pay)}
              rel="nofollow"
              className={btn}
              style={btnStyle}
              aria-label={`${item.cta}: ${item.name}, ${item.price}${item.period ?? ''}, pay securely with Stripe`}
            >
              {item.cta}{item.deposit ? ` · ${item.deposit} deposit` : ''}
            </a>
            <a href={askLink(item.name)} className="block text-center text-[13.5px] font-semibold underline underline-offset-2" style={{ color: C.ink }}>
              Ask on WhatsApp
            </a>
          </>
        ) : (
          <a href={askLink(item.name)} className={btn} style={btnStyle} aria-label={`Ask about ${item.name} on WhatsApp`}>
            Ask on WhatsApp
          </a>
        )}
      </div>
    </article>
  );
}


/** Questions the visitor can say yes to, right above the offers. */
export function ProblemCheck({ children }: { children: ReactNode }) {
  return <p className="m-0 px-[max(5vw,16px)] pt-7 pb-1 text-[16px] font-bold leading-[1.5] max-w-[88ch] box-content">{children}</p>;
}

/** Page frame for every flyer: fonts, colours, the red band on top, then How buying works and the fine print. */
export function FlyerShell({ children }: { children: ReactNode }) {
  return (
    <main
      className={`${anton.variable} ${archivo.variable} flex-1 pt-[72px] md:pt-[96px]`}
      style={{ background: `linear-gradient(#1e2530, #1e2530) top / 100% 96px no-repeat, ${C.bg}`, color: C.ink, fontFamily: 'var(--font-archivo), system-ui, sans-serif' }}
    >
      <style>{`.launch-btn:hover,.launch-btn:focus-visible{background:${C.btnHover}!important;outline:3px solid ${C.line};outline-offset:2px}.launch-btn-line:hover,.launch-btn-line:focus-visible{background:${C.ink}!important;color:${C.bg}!important}`}</style>

      <div className="flex items-center justify-between gap-3 px-[max(5vw,16px)] py-3" style={{ background: C.band, color: C.bandInk }}>
        {/* Same wordmark as the site header, in the band's own colour. */}
        <span className="whitespace-nowrap text-[15px] md:text-[17px] leading-none font-extrabold tracking-[-0.02em]" style={{ fontFamily: 'var(--font-jakarta), system-ui, sans-serif' }}>
          Parsons<span className="mx-0.5 opacity-60" aria-hidden="true">/</span><span className="font-light tracking-[-0.01em]"><span className="sr-only"> </span>Digital</span>
        </span>
        <span className="text-right text-[12px] md:text-[14px] leading-tight font-bold">2027 founding-client launch</span>
      </div>

      {children}

      <section className="px-[max(5vw,16px)] py-7">
        <h2 className="m-0 mb-4 text-[clamp(30px,4vw,44px)] leading-none uppercase" style={display}>How buying works</h2>
        <ol className="grid gap-3.5 max-w-[1240px] md:grid-cols-3 list-none p-0 m-0">
          {[
            ['Pick and pay', 'Choose a service and check out securely with Stripe. You’ll see the full price and terms before you pay.'],
            ['Get your receipt', 'Stripe emails your receipt, and I email you the same business day with what happens next.'],
            ['I get to work', 'I’ll ask for secure access to anything I need — no passwords by email. Sending new text or photos? Get them to me within a week, or I’ll launch with what you have.'],
          ].map(([t, d]) => (
            <li key={t} className="p-4" style={{ background: C.card, border: `2px solid ${C.line}` }}>
              <b className="block text-[18px] mb-1">{t}</b>
              <span className="text-[15px]" style={{ color: C.muted }}>{d}</span>
            </li>
          ))}
        </ol>
      </section>

      <p className="m-0 px-[max(5vw,16px)] pt-5 pb-9 text-[14px]" style={{ color: C.muted, background: C.card, borderTop: `6px solid ${C.line}` }}>
        Founding rates for my first 5 clients, or until February 15, 2027 — whichever comes first. Taxes extra where applicable.{' '}
        <Link href="/terms" className="underline underline-offset-2" style={{ color: C.ink }}>Full terms</Link> at checkout. Questions first?{' '}
        <a href={askLink('the 2027 founding rates')} className="underline underline-offset-2" style={{ color: C.ink }}>Message me on WhatsApp</a>.
      </p>
    </main>
  );
}

/**
 * One-offer flyer (for outreach emails): a headline, the price in the burst, that one card,
 * and a "See all services" button to the full /2027 flyer.
 */
export function SingleOfferFlyer({ item, headline, intro, check }: { item: LaunchItem; headline: string; intro: string; check: string }) {
  return (
    <FlyerShell>
      <header
        className="grid gap-6 items-center px-[max(5vw,16px)] py-[clamp(28px,5vw,64px)] md:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)]"
        style={{ background: C.hero, color: C.heroInk, borderBottom: `6px solid ${C.tag}` }}
      >
        <div>
          <p className="m-0 font-extrabold uppercase tracking-[0.08em] text-[15px]" style={{ color: C.tag }}>Founding-client rate</p>
          <h1 className="mt-2 mb-3 text-[clamp(40px,7vw,84px)] leading-[0.95] uppercase" style={display}>{headline}</h1>
          <p className="m-0 text-[17px] leading-[1.55] max-w-[54ch]">{intro}</p>
        </div>
        <div
          className="justify-self-center w-[min(300px,80vw)] aspect-square grid place-items-center text-center -rotate-[8deg]"
          style={{ background: C.tag, color: C.tagInk, clipPath: BURST }}
        >
          <div>
            <small className="font-extrabold text-[16px] uppercase">{item.name}</small>
            <b className="block text-[clamp(64px,12vw,110px)] leading-[0.9]" style={display}>{item.price}</b>
            <small className="font-extrabold text-[16px] uppercase">Founding rate</small>
          </div>
        </div>
      </header>

      <ProblemCheck>{check}</ProblemCheck>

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
