import RevealWrapper from '@/components/ui/RevealWrapper';

const PATHS = [
  {
    href: '#services',
    title: 'Custom websites',
    text: 'Built from scratch for your business, and yours to keep.',
    icon: 'M3 5h18v14H3zM3 9h18',
  },
  {
    href: '#shop',
    title: 'Digital solutions',
    text: 'Done-for-you fixes and add-ons, no calls needed.',
    icon: 'M13 3 5 13h6l-1 8 8-10h-6z',
  },
] as const;

/** Phones only: says what I do in one line, then splits into the two paths. */
export default function PathsIntro() {
  return (
    <section aria-labelledby="paths-heading" className="px-6 pt-14 pb-8 border-t border-[rgba(244,243,240,0.08)]">
      <RevealWrapper>
        <h2 id="paths-heading" className="m-0 text-[24px] font-extrabold leading-[1.3] tracking-[-0.02em] text-[#f4f3f0] [text-wrap:balance]">
          I build custom websites and digital solutions that keep small businesses{' '}
          <span className="text-[#0891b2]">busy</span> and the money coming in.
        </h2>
      </RevealWrapper>
      <RevealWrapper delay={100} className="mt-8 flex flex-col gap-3">
        {PATHS.map((path) => (
          <a
            key={path.href}
            href={path.href}
            className="flex items-center gap-4 rounded-2xl border border-[rgba(8,145,178,0.4)] bg-[rgba(8,145,178,0.08)] p-5 no-underline transition-[transform,background-color] active:scale-[0.98] active:bg-[rgba(8,145,178,0.18)]"
          >
            <span aria-hidden="true" className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#0891b2]">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <path d={path.icon} />
              </svg>
            </span>
            <span className="min-w-0 flex-1">
              <span className="block text-[18px] font-bold tracking-[-0.01em] text-[#f4f3f0]">{path.title}</span>
              <span className="mt-1 block text-[13px] leading-[1.5] text-[rgba(244,243,240,0.65)]">{path.text}</span>
            </span>
            <span aria-hidden="true" className="text-[18px] text-[#22c3e6]">↓</span>
          </a>
        ))}
      </RevealWrapper>
    </section>
  );
}
