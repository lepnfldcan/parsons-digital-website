import SectionEyebrow from '@/components/ui/SectionEyebrow';
import RevealWrapper from '@/components/ui/RevealWrapper';
import { STEPS } from '@/lib/steps';

const STEP_DELAYS = [0, 100, 200, 300] as const;

export default function HowItWorks() {
  return (
    <section id="process" className="max-w-[1200px] mx-auto py-20 px-6 md:py-[120px] md:px-[60px]">
      <SectionEyebrow num="05">Process</SectionEyebrow>
      <RevealWrapper>
        <h2 className="text-[clamp(32px,4vw,52px)] font-extrabold leading-[1.1] tracking-[-0.02em] text-[#f4f3f0] mb-10 md:mb-[60px]">
          How it works
        </h2>
      </RevealWrapper>

      {/* Phones: vertical timeline. md and up: four columns with a horizontal line. */}
      <div className="relative md:grid md:grid-cols-4">
        {/* Vertical line through the dot centres (phones), fading at the bottom */}
        <div
          aria-hidden="true"
          className="md:hidden absolute left-1 top-2 bottom-2 w-px"
          style={{ background: 'linear-gradient(180deg, rgba(8,145,178,0.5) 0%, rgba(8,145,178,0.5) 85%, transparent 100%)' }}
        />
        {/* Horizontal line, first dot to last, fading out at the end (desktop) */}
        <div
          aria-hidden="true"
          className="hidden md:block absolute pointer-events-none top-2 left-[5px] right-[calc(25%-5px)] h-px"
          style={{ background: 'linear-gradient(90deg, rgba(8,145,178,0.35), rgba(8,145,178,0.35) 85%, rgba(8,145,178,0.1))' }}
        />

        {STEPS.map((step, index) => (
          <RevealWrapper key={step.num} delay={STEP_DELAYS[index]}>
            <div className={`relative pl-10 md:pl-0 md:pb-0 md:pr-8 ${index === STEPS.length - 1 ? '' : 'pb-6'}`}>
              {/* Section-coloured backing (desktop) so the timeline passes behind the dot + number */}
              <div className="flex w-fit items-center gap-2 mb-2 md:mb-5 md:bg-[#1e2530] md:pr-2.5 text-[11px] font-extrabold text-[#0891b2] tracking-[0.06em]">
                <div aria-hidden="true" className="absolute left-0 top-1 md:static w-2.5 h-2.5 rounded-full bg-[#0891b2] shrink-0" />
                {step.num}
              </div>
              <h3 className="text-[16px] font-bold text-[#f4f3f0] tracking-[-0.01em] mb-2.5">
                {step.title}
              </h3>
              <p className="text-[13px] leading-[1.65] font-light text-[#f4f3f0] md:font-normal md:text-[rgba(244,243,240,0.45)]">
                {step.desc}
              </p>
            </div>
          </RevealWrapper>
        ))}
      </div>
    </section>
  );
}
