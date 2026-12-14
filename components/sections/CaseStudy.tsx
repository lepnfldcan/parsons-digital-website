import SectionEyebrow from '@/components/ui/SectionEyebrow';
import RevealWrapper from '@/components/ui/RevealWrapper';
import WorkCard from '@/components/sections/work/WorkCard';
import { PROJECTS } from '@/lib/projects';

export default function CaseStudy() {
  return (
    <section id="work" className="max-w-[1200px] mx-auto py-[72px] px-6 md:py-[100px] md:px-[60px]">
      <SectionEyebrow num="01">Work</SectionEyebrow>
      <RevealWrapper>
        <h2 className="text-[clamp(32px,4vw,52px)] font-extrabold leading-[1.1] tracking-[-0.02em] text-[#f4f3f0] mb-7 md:mb-12">
          Here&apos;s what I&apos;ve built.
        </h2>
      </RevealWrapper>
      {/* Phones: stacked. md and up: two projects side by side. */}
      <div className="flex flex-col gap-12 md:grid md:grid-cols-2 md:gap-8 md:items-stretch">
        {PROJECTS.map((project) => <WorkCard key={project.id} project={project} />)}
      </div>
    </section>
  );
}
