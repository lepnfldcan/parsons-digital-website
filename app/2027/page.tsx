import { Metadata } from 'next';
import { pageUrls } from '@/lib/seo';
import { LAUNCH, LAUNCH_GROUPS } from '@/lib/launch-2027';
import { C, BURST, display, Card, FlyerShell } from './flyer';

export const metadata: Metadata = {
  title: '2027 Launch Prices — Parsons Digital',
  description:
    'Launch prices for small businesses, January to June 2027: $27 quick fixes, websites from $199, and monthly care from $27 a month.',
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
          <p className="m-0 text-[clamp(110px,22vw,260px)] leading-[0.85]" style={display}>
            20<span style={{ color: C.yr }}>27</span>
          </p>
          <h1 className="mt-3.5 mb-2.5 text-[clamp(32px,5vw,52px)] leading-[1.05] uppercase" style={display}>
            Launch deals for small businesses
          </h1>
          <p className="m-0 text-[17px] max-w-[46ch]">
            Selected quick wins and starter websites at launch prices. These rates run January through June—after that, prices go up. For custom websites and my full range of services, see parsonsdigital.com.
          </p>
        </div>
        <div
          className="justify-self-center w-[min(300px,80vw)] aspect-square grid place-items-center text-center -rotate-[8deg]"
          style={{ background: C.tag, color: C.tagInk, clipPath: BURST }}
        >
          <div>
            <small className="font-extrabold text-[16px] uppercase">Quick fixes</small>
            <b className="block text-[clamp(64px,12vw,110px)] leading-[0.9]" style={display}>$27</b>
            <small className="font-extrabold text-[16px] uppercase">Until {LAUNCH.quickFixEndsShort}</small>
          </div>
        </div>
      </header>

      {LAUNCH_GROUPS.map((g) => (
        <section key={g.id} id={g.id} className="px-[max(5vw,16px)] py-7">
          <h2 className="m-0 mb-1.5 flex items-center gap-3 text-[clamp(30px,4vw,44px)] leading-none uppercase" style={display}>
            {g.title}
            <span aria-hidden="true" className="flex-1 h-1" style={{ background: C.line }} />
          </h2>
          <p className="m-0 mb-4 text-[15px]" style={{ color: C.muted }}>{g.intro}</p>
          <div className={`grid gap-3.5 grid-cols-1 sm:grid-cols-2 ${g.items.length === 2 ? 'lg:grid-cols-2 max-w-[768px]' : 'lg:grid-cols-3 max-w-[1152px]'}`}>
            {g.items.map((item) => <Card key={item.id} item={item} />)}
          </div>
        </section>
      ))}

    </FlyerShell>
  );
}
