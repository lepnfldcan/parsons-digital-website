import SectionLabel from '@/components/ui/SectionLabel';
import RevealWrapper from '@/components/ui/RevealWrapper';
import WorkCard from '@/components/sections/work/WorkCard';
import { PROJECTS } from '@/lib/projects';

export default function CaseStudy() {
  return (
    <section id="work" className="max-w-[1200px] mx-auto">

      {/* MOBILE ONLY — stacked project cards */}
      <div className="md:hidden py-[72px] px-6">
        <span style={{
          fontSize: '9px',
          fontWeight: 800,
          color: 'rgba(8,145,178,0.4)',
          letterSpacing: '0.22em',
          textTransform: 'uppercase',
          display: 'block',
          marginBottom: '10px',
        }}>
          01 — Work
        </span>
        <h2 style={{ fontSize: '32px', fontWeight: 800, letterSpacing: '-0.02em', lineHeight: 1.1, color: '#f4f3f0', margin: '0 0 28px' }}>
          Here&apos;s what I&apos;ve built.
        </h2>
        <div className="flex flex-col gap-12">
          {PROJECTS.map((project) => <WorkCard key={project.id} project={project} mobile />)}
        </div>
      </div>

      {/* DESKTOP ONLY — two projects side by side */}
      <div className="hidden md:block py-[100px] px-[60px]">
        <SectionLabel>Work</SectionLabel>
        <RevealWrapper>
          <h2 className="text-[clamp(32px,4vw,52px)] font-extrabold leading-[1.1] tracking-[-0.02em] text-[#f4f3f0] mb-12">
            Here&apos;s what I&apos;ve built.
          </h2>
        </RevealWrapper>
        <div className="grid grid-cols-2 gap-8 items-stretch">
          {PROJECTS.map((project) => <WorkCard key={project.id} project={project} />)}
        </div>
      </div>
    </section>
  );
}
