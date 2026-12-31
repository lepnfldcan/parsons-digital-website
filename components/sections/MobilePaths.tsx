import RevealWrapper from '@/components/ui/RevealWrapper';
import { WEBSITE_TIERS } from '@/lib/pricing';

const PATHS = [
  {
    href: '#services',
    title: 'Custom websites',
    text: `Built from scratch and yours to keep. From ${WEBSITE_TIERS.quickLaunch.price}.`,
    frame: 'border-[rgba(8,145,178,0.55)] bg-[linear-gradient(135deg,rgba(8,145,178,0.22),rgba(8,145,178,0.05))]',
    chip: 'bg-[#0891b2] text-white',
    icon: <path d="M3 5h18v12H3zM8 21h8M12 17v4M3 9h18" />,
  },
  {
    href: '#shop',
    title: 'Digital solutions',
    text: 'Quick fixes, your Google profile, Tap & Go cards and chatbots.',
    frame: 'border-[rgba(255,138,61,0.5)] bg-[linear-gradient(135deg,rgba(255,138,61,0.18),rgba(255,138,61,0.04))]',
    chip: 'bg-[#ff8a3d] text-[#1e2530]',
    icon: <path d="M13 2 4 14h7l-1 8 9-12h-7z" />,
  },
];

/** Phones only: what I do in one line, then the two ways in. */
export default function MobilePaths() {
  return (
    <section aria-label="What I do" className="md:hidden px-6 pt-14 pb-2">
      <RevealWrapper>
        <p className="m-0 text-[25px] font-extrabold leading-[1.25] tracking-[-0.02em] text-[#f4f3f0] [text-wrap:balance]">
          I build custom websites and digital solutions that keep small businesses <span className="text-[#22c3e6]">busy</span> and the money coming in.
        </p>
      </RevealWrapper>
      <div className="mt-8 flex flex-col gap-3">
        {PATHS.map((p, i) => (
          <RevealWrapper key={p.href} delay={i ? 100 : 0}>
            <a href={p.href} className={`flex items-center gap-4 rounded-2xl border p-5 no-underline transition-transform duration-150 active:scale-[0.98] ${p.frame}`}>
              <span className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl ${p.chip}`}>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{p.icon}</svg>
              </span>
              <span className="min-w-0 flex-1">
                <span className="block text-[19px] font-extrabold text-[#f4f3f0]">{p.title}</span>
                <span className="mt-1 block text-[13px] leading-[1.5] text-[rgba(244,243,240,0.65)]">{p.text}</span>
              </span>
              <span aria-hidden="true" className="text-[20px] text-[#f4f3f0]">&darr;</span>
            </a>
          </RevealWrapper>
        ))}
      </div>
    </section>
  );
}
