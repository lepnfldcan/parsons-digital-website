import SectionEyebrow from '@/components/ui/SectionEyebrow';
import RevealWrapper from '@/components/ui/RevealWrapper';
import WorkMobile from '@/components/sections/work/WorkMobile';
import WorkCard from '@/components/sections/work/WorkCard';
import { QuoteBody, QuoteHeadline } from '@/components/sections/work/Testimonial';
import { PROJECTS } from '@/lib/projects';

/** The quote leads; the two projects sit beside the rest of it, staggered (md and up). */
export default function CaseStudy() {
  const [luminary, northwest] = PROJECTS;
  return (
    <section id="work" className="max-w-[1200px] mx-auto py-16 px-6 md:py-[130px] md:px-[60px]">
      <SectionEyebrow num="06">Work</SectionEyebrow>
      <RevealWrapper>
        <h2 className="text-[clamp(32px,4vw,52px)] font-extrabold leading-[1.1] tracking-[-0.02em] text-[#f4f3f0]">
          Here&apos;s what I&apos;ve built.
        </h2>
      </RevealWrapper>
      <WorkMobile />
      <RevealWrapper className="hidden md:block md:mt-20">
        <QuoteHeadline />
      </RevealWrapper>
      <div className="hidden md:mt-[72px] md:grid md:grid-cols-3 md:gap-8 lg:gap-14">
        <RevealWrapper>
          <QuoteBody />
        </RevealWrapper>
        <WorkCard project={luminary} />
        <WorkCard project={northwest} className="md:pt-24" />
      </div>
    </section>
  );
}
