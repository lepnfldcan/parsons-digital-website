import { Metadata } from 'next';
import { pageUrls } from '@/lib/seo';
import Link from 'next/link';
import { LAUNCH_GROUPS } from '@/lib/launch-2027';
import { askLink } from '@/components/order/AskWhatsApp';
import { C, BURST, display, Card, FlyerShell, ProblemCheck } from './flyer';

export const metadata: Metadata = {
  title: '2027 Founding-Client Launch — Parsons Digital',
  description:
    'Founding rates for small businesses: $27 January quick fixes, websites from $349, and monthly care from $27 for the first month.',
  ...pageUrls('/2027'),
};

export default function Launch2027() {
  return (
    <FlyerShell>
      <header
        className="grid gap-6 items-center px-[max(5vw,16px)] py-[clamp(28px,5vw,64px)] md:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)]"
        style={{ background: C.hero, color: C.heroInk, borderBottom: `6px solid ${C.tag}` }}
      >
        <div>
          <h1 className="m-0 mb-4 text-[clamp(48px,8.4vw,108px)] leading-[0.95] uppercase" style={display}>
            Get seen, heard and booked in 20<span style={{ color: C.yr }}>27</span>.
          </h1>
          <p className="m-0 text-[17px] leading-[1.55] max-w-[54ch]">
            I&apos;m Liam. I fix the small digital things that quietly cost small businesses customers — broken booking links, invisible Google profiles, reviews nobody asks for — and build starter websites when you need one. Founding-client rates until February 15.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a href="#quick-wins" className="launch-btn inline-flex min-h-[48px] items-center px-5 font-extrabold uppercase no-underline" style={{ background: C.tag, color: C.tagInk, border: `2px solid ${C.tag}` }}>
              Fix one thing for $27
            </a>
            <a href="#websites" className="launch-btn-line inline-flex min-h-[48px] items-center px-5 font-extrabold uppercase no-underline" style={{ color: C.ink, border: `2px solid ${C.line}` }}>
              See founding rates
            </a>
          </div>
        </div>
        <div
          className="justify-self-center w-[min(300px,80vw)] aspect-square grid place-items-center text-center -rotate-[8deg]"
          style={{ background: C.tag, color: C.tagInk, clipPath: BURST }}
        >
          <div>
            <small className="font-extrabold text-[16px] uppercase">Launch Fix</small>
            <b className="block text-[clamp(64px,12vw,110px)] leading-[0.9]" style={display}>$27</b>
            <small className="font-extrabold text-[16px] uppercase">January only</small>
          </div>
        </div>
      </header>

      <ProblemCheck>
        Something broken on your site? No way to book you online? Reviews stuck where they were last year? Start below — most fixes done within 2 business days.
      </ProblemCheck>

      {LAUNCH_GROUPS.map((g) => (
        <section key={g.id} id={g.id} className="scroll-mt-[80px] md:scroll-mt-[100px] px-[max(5vw,16px)] py-7">
          <h2 className="m-0 mb-1.5 flex items-center gap-3 text-[clamp(30px,4vw,44px)] leading-none uppercase" style={display}>
            {g.title}
            <span aria-hidden="true" className="flex-1 h-1" style={{ background: C.line }} />
          </h2>
          <p className="m-0 mb-4 text-[15px]" style={{ color: C.muted }}>{g.intro}</p>
          {g.note && (
            <p className="-mt-2 mb-4 text-[15px]">
              <Link href="/#services" className="font-bold underline underline-offset-2" style={{ color: C.ink }}>{g.note}</Link>
            </p>
          )}
          <div className={`grid gap-3.5 grid-cols-1 ${g.items.length > 1 ? 'sm:grid-cols-2' : ''} ${{ 1: 'max-w-[440px]', 2: 'max-w-[768px]' }[g.items.length] ?? 'lg:grid-cols-3 max-w-[1152px]'}`}>
            {g.items.map((item) => <Card key={item.id} item={item} />)}
          </div>
          {g.askLine && (
            <p className="mt-4 mb-0 text-[15px]">
              {g.askLine.text}{' '}
              <a href={askLink(g.askLine.product)} className="font-bold underline underline-offset-2" style={{ color: C.ink }}>{g.askLine.link}</a>
              {g.askLine.after}
            </p>
          )}
        </section>
      ))}

    </FlyerShell>
  );
}
