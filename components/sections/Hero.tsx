import HeroDevices from '@/components/ui/HeroDevices';
import HeroLaptop from '@/components/ui/HeroLaptop';

// One hero for every screen size. Below md it keeps the phone look (PD mark, stacked glow buttons,
// circuit gleam, staggered reveal); from md up it's the desktop layout, with the devices visual from xl.
const reveal = {
  mark: 'max-md:[animation:markReveal_0.8s_cubic-bezier(0.22,1,0.36,1)_0.2s_both]',
  line: 'max-md:[animation:markReveal_0.8s_cubic-bezier(0.22,1,0.36,1)_0.35s_both]',
  eyebrow: 'max-md:[animation:markReveal_0.8s_cubic-bezier(0.22,1,0.36,1)_0.45s_both]',
  headline: 'max-md:[animation:heroHeadlineReveal_0.9s_cubic-bezier(0.22,1,0.36,1)_0.55s_both]',
  tagline: 'max-md:[animation:taglineReveal_0.6s_cubic-bezier(0.22,1,0.36,1)_0.72s_both]',
  buttons: 'max-md:[animation:taglineReveal_0.6s_cubic-bezier(0.22,1,0.36,1)_0.85s_both]',
  proof: 'max-md:[animation:taglineReveal_0.6s_cubic-bezier(0.22,1,0.36,1)_1.05s_both]',
};

function ArrowDown() {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true" className="hidden md:block">
      <path d="M7 3v8M3 7l4 4 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function ArrowRight() {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true" className="hidden md:block">
      <path d="M3 7h8M7 3l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-[#1e2530] flex flex-col justify-center items-start text-left min-h-[100svh] px-8 pt-[140px] pb-20 max-md:[@media(max-height:760px)]:pt-[156px] md:items-stretch md:min-h-screen md:px-[60px] md:pb-[100px]">
      {/* Radial glow: phone version */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none md:hidden"
        style={{
          background: `
            radial-gradient(ellipse 120% 45% at 50% 0%, rgba(8,145,178,0.13) 0%, transparent 65%),
            radial-gradient(ellipse 80% 35% at 50% 100%, rgba(8,145,178,0.07) 0%, transparent 65%)
          `,
        }}
      />
      {/* Radial glow: desktop version */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none hidden md:block"
        style={{
          background: `
            radial-gradient(ellipse 60% 50% at 80% 50%, rgba(8,145,178,0.08) 0%, transparent 70%),
            radial-gradient(ellipse 40% 60% at 10% 80%, rgba(8,145,178,0.04) 0%, transparent 70%)
          `,
        }}
      />

      {/* Grid pattern: 60px on phones, 80px on desktop */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none bg-[length:60px_60px] md:bg-[length:80px_80px]"
        style={{
          backgroundImage: `
            linear-gradient(rgba(244,243,240,0.025) 1px, transparent 1px),
            linear-gradient(90deg, rgba(244,243,240,0.025) 1px, transparent 1px)
          `,
        }}
      />

      {/* Diagonal circuit gleam along the grid lines (phones) */}
      <div aria-hidden="true" className="hero-gleam md:hidden" />

      {/* Content: two columns from xl up, with the devices visual on the right */}
      <div className="relative z-10 w-full xl:grid xl:grid-cols-[1.05fr_1fr] xl:gap-12 xl:items-center xl:max-w-[1320px] xl:mx-auto">
        <div className="flex flex-col items-start md:block">
          {/* PD mark + cyan connector (phones) */}
          <div
            aria-hidden="true"
            className={`md:hidden [@media(max-height:760px)]:hidden flex items-center justify-center w-[72px] h-[72px] mb-4 rounded-[13px] bg-[#3d4555] ${reveal.mark}`}
            style={{ boxShadow: '0 0 28px rgba(8,145,178,0.38), 0 0 60px rgba(8,145,178,0.14)' }}
          >
            <div className="flex items-center gap-1 px-2 text-[30px] font-extrabold text-[#f4f3f0] tracking-[-0.03em]" style={{ fontFamily: 'Syne, sans-serif' }}>
              <span>P</span>
              <div className="shrink-0 w-[3.5px] h-6 bg-[#0891b2] rounded-full" style={{ transform: 'rotate(14deg)' }} />
              <span>D</span>
            </div>
          </div>
          <div aria-hidden="true" className={`md:hidden [@media(max-height:760px)]:hidden w-8 h-px mb-3 bg-[#0891b2] opacity-60 ${reveal.line}`} />

          <a
            href="/2027"
            className={`inline-flex items-center gap-2 mb-5 md:mb-6 px-3.5 py-2 min-h-[44px] md:min-h-0 rounded-full no-underline text-[13px] font-semibold text-[#f4f3f0] bg-[rgba(255,138,61,0.14)] border border-[rgba(255,138,61,0.5)] hover:bg-[rgba(255,138,61,0.24)] transition-colors ${reveal.eyebrow}`}
          >
            See the <span className="font-extrabold text-[#ff8a3d]">2027 founding-client flyer</span>
            <ArrowRight />
          </a>

          <div className={`flex items-center gap-2.5 mb-5 md:mb-7 text-[#0891b2] text-[10px] md:text-[11px] font-semibold md:font-medium tracking-[0.18em] uppercase ${reveal.eyebrow}`}>
            <div aria-hidden="true" className="hidden md:block w-7 h-px bg-[#0891b2]" />
            Digital Solutions for Service Businesses
          </div>

          <h1 className={`max-w-[340px] mb-5 text-[clamp(36px,9vw,52px)] leading-[1.1] md:max-w-[900px] md:mb-8 md:text-[clamp(48px,7vw,88px)] md:leading-[1.04] xl:text-[clamp(56px,4.9vw,76px)] font-extrabold tracking-[-0.03em] text-[#f4f3f0] ${reveal.headline}`}>
            Your website should be{' '}
            <em className="text-[#0891b2] not-italic">working</em> while you{' '}
            <span className="whitespace-nowrap">
              sleep.
              <HeroLaptop className="md:hidden inline-block w-[0.95em] ml-[0.08em] align-baseline" />
            </span>
          </h1>

          <p className={`mb-8 text-[15px] leading-[1.65] text-[rgba(244,243,240,0.6)] md:mb-12 md:max-w-[540px] md:text-[18px] md:leading-[1.7] md:text-[rgba(244,243,240,0.55)] font-light ${reveal.tagline}`}>
            Custom websites and quick digital fixes for service businesses in Canada, the US and Mexico. Clear prices, you own everything, and you work directly with me.
          </p>

          <div className={`grid w-full grid-cols-2 gap-2.5 md:flex md:w-auto md:flex-row md:items-center md:gap-5 ${reveal.buttons}`}>
            <a
              href="#services"
              className="inline-flex items-center justify-center gap-2 no-underline tracking-[0.01em] text-[13px] font-semibold text-[#0891b2] min-h-[46px] px-2 py-[11px] transition-transform active:scale-[0.97] md:min-h-0 md:text-[14px] md:active:scale-100 rounded-lg border border-[rgba(8,145,178,0.25)] shadow-[0_0_12px_rgba(8,145,178,0.1)] [-webkit-tap-highlight-color:transparent] md:p-0 md:border-0 md:rounded-none md:shadow-none md:tracking-normal md:font-medium md:text-[rgba(244,243,240,0.6)] md:transition-colors md:duration-200 md:hover:text-[#f4f3f0]"
            >
              See pricing
              <ArrowDown />
            </a>
            <a
              href="#work"
              className="inline-flex items-center justify-center min-h-[46px] px-2 text-center text-[13px] font-semibold text-[#0891b2] rounded-lg border border-[rgba(8,145,178,0.25)] shadow-[0_0_12px_rgba(8,145,178,0.1)] [-webkit-tap-highlight-color:transparent] transition-transform active:scale-[0.97] md:hidden"
            >
              See what I&apos;ve built
            </a>
            <a
              href="#contact"
              className="inline-flex items-center justify-center gap-2 no-underline tracking-[0.01em] text-[14px] font-semibold text-[#0891b2] bg-[rgba(8,145,178,0.1)] max-md:col-span-2 min-h-[46px] md:min-h-0 px-8 py-[13px] max-md:active:scale-[0.98] rounded-lg border border-[rgba(8,145,178,0.45)] shadow-[0_0_24px_rgba(8,145,178,0.18),inset_0_0_16px_rgba(8,145,178,0.07)] [-webkit-tap-highlight-color:transparent] md:bg-[#0891b2] md:text-white md:font-bold md:px-7 md:py-3.5 md:rounded-[7px] md:border-0 md:shadow-none md:transition-[background,transform] md:duration-200 md:hover:bg-[#0779a0] md:hover:-translate-y-px"
            >
              Get in touch
              <ArrowRight />
            </a>
          </div>

          <p className={`mt-5 md:mt-6 text-[11px] md:text-[12px] leading-[1.6] tracking-[0.06em] text-[rgba(244,243,240,0.55)] ${reveal.proof}`}>
            Full sites in 2 to 6 weeks &nbsp;·&nbsp; Small fixes usually within 2 business days
          </p>
        </div>

        <div className="hidden xl:block">
          <HeroDevices />
        </div>
      </div>

      {/* Scroll hint: centred dot on phones, line + label bottom-left on desktop */}
      <div
        aria-hidden="true"
        className="max-md:[@media(max-height:860px)]:hidden absolute bottom-7 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1.5 text-[9px] tracking-[0.14em] uppercase text-[rgba(244,243,240,0.18)] md:bottom-10 md:left-[60px] md:translate-x-0 md:flex-row md:gap-3 md:text-[11px] md:tracking-[0.12em] md:text-[rgba(244,243,240,0.25)]"
      >
        <div className="md:hidden w-1 h-1 rounded-full bg-[rgba(244,243,240,0.18)] [animation:scrollBounce_1.8s_ease-in-out_infinite]" />
        <div className="hidden md:block w-10 h-px bg-[rgba(244,243,240,0.15)]" />
        Scroll
      </div>
    </section>
  );
}
