import RevealWrapper from '@/components/ui/RevealWrapper';

/** What the Care Plan covers, so buyers of monthly websites know what's included. No prices here: those are on the flyer. */
export default function CarePlanBlock() {
  return (
    <section aria-labelledby="care-heading" className="max-w-[1200px] mx-auto px-6 pb-16 md:px-[60px] md:pb-[100px]">
      <RevealWrapper>
        <div className="rounded-xl border border-[rgba(8,145,178,0.3)] bg-[rgba(8,145,178,0.06)] p-5 md:p-8">
          <h3 id="care-heading" className="text-[20px] md:text-[26px] font-extrabold tracking-[-0.02em] text-[#f4f3f0]">
            Looked after, every month.
          </h3>
          <p className="mt-3 max-w-[760px] text-[14px] md:text-base font-light leading-[1.7] text-[rgba(244,243,240,0.75)]">
            The Care Plan keeps your website and Google profile working: managed hosting and security updates, backups, up to 30 minutes of small edits, your Google profile kept current, review replies done for you, help getting new reviews, and a one-line monthly report. Your domain stays in your name.
          </p>
          <p className="mt-3 text-[13px] md:text-[14px] text-[rgba(244,243,240,0.55)]">
            No annual lock-in — cancel any time after month 3. Included with monthly website plans; optional with everything else.
          </p>
        </div>
      </RevealWrapper>
    </section>
  );
}
