import RevealWrapper from '@/components/ui/RevealWrapper';

const COVERED = [
  'Small edits to your pages, done for you',
  'Your Google profile kept current',
  'Review replies written for you',
  'Help getting new reviews',
  'Hosting, security updates and backups',
  'A one-line report every month',
];

/** What the Care Plan covers, so buyers of monthly websites know what's included. No prices here: those are on the flyer. */
export default function CarePlanBlock() {
  return (
    <section aria-labelledby="care-heading" className="max-w-[1200px] mx-auto px-6 pb-16 md:px-[60px] md:pb-[100px]">
      <RevealWrapper>
        <div className="rounded-xl border border-[rgba(8,145,178,0.3)] bg-[rgba(8,145,178,0.06)] p-5 md:p-8">
          <div className="flex items-center gap-3.5 md:gap-4">
            {/* Heart with a plus: care */}
            <svg aria-hidden="true" className="shrink-0 w-11 h-11 md:w-14 md:h-14" viewBox="0 0 24 24" fill="none">
              <path d="M12 21s-8.5-5.2-8.5-11.3A4.7 4.7 0 0 1 12 6.9a4.7 4.7 0 0 1 8.5 2.8C20.5 15.8 12 21 12 21z" fill="#22c3e6" />
              <path d="M12 9.4v6M9 12.4h6" stroke="#10242c" strokeWidth="2" strokeLinecap="round" />
            </svg>
            <div>
              <h3 id="care-heading" className="text-[24px] md:text-[32px] font-extrabold leading-[1.15] tracking-[-0.02em] text-[#f4f3f0]">
                The Care Plan
              </h3>
              <p className="text-[14px] md:text-[17px] font-semibold text-[#22c3e6]">Your website, cared for every month.</p>
            </div>
          </div>
          <ul className="mt-5 md:mt-6 grid gap-x-10 gap-y-3 md:grid-cols-2">
            {COVERED.map((item) => (
              <li key={item} className="flex items-start gap-2.5 text-[14px] md:text-base leading-[1.45] text-[rgba(244,243,240,0.85)]">
                <svg aria-hidden="true" className="mt-[3px] shrink-0" width="14" height="14" viewBox="0 0 12 12" fill="none">
                  <path d="M2 6.2l2.6 2.6L10 3.4" stroke="#22c3e6" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                {item}
              </li>
            ))}
          </ul>
          <p className="mt-5 pt-4 border-t border-[rgba(244,243,240,0.1)] text-[14px] md:text-base font-semibold text-[#f4f3f0]">
            Your domain stays in your name.
          </p>
          <p className="mt-1 text-[13px] md:text-[14px] text-[rgba(244,243,240,0.55)]">
            No annual lock-in — cancel any time after month 3. Included with monthly website plans; optional with everything else.
          </p>
        </div>
      </RevealWrapper>
    </section>
  );
}
