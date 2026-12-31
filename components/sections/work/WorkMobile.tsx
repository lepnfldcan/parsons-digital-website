import Image from 'next/image';
import RevealWrapper from '@/components/ui/RevealWrapper';
import { LOCKUPS } from '@/components/sections/work/brands';
import { QuoteHeadline } from '@/components/sections/work/Testimonial';
import { PROJECTS, TESTIMONIAL, type Project } from '@/lib/projects';

function Card({ project, children }: { project: Project; children?: React.ReactNode }) {
  const Lockup = LOCKUPS[project.id];
  return (
    <article className="rounded-2xl border border-[rgba(244,243,240,0.1)] bg-[rgba(244,243,240,0.03)] p-3">
      <a href={project.href} target="_blank" rel="noopener noreferrer" aria-hidden="true" tabIndex={-1} className="relative block aspect-[16/9] overflow-hidden rounded-lg">
        <Image src={project.shot.src} alt={project.shot.alt} fill sizes="(max-width: 767px) 90vw, 1px" quality={85} className="object-cover object-top" />
      </a>
      <div className="px-2 pb-1">
        <h3 className="mt-4 mb-0"><Lockup /></h3>
        <p className="mt-2 text-[12.5px] text-[#a3adbb]">{project.descriptor}</p>
        <ul className="mt-2 flex list-none flex-col p-0 text-[13px] font-light leading-[1.7] text-[#dfe3e8]">
          {project.bullets.map((b) => <li key={b}>{b}</li>)}
        </ul>
        {children}
        <a
          href={project.href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${project.name}: ${project.linkLabel} (opens in a new tab)`}
          className="mt-1 inline-flex min-h-[44px] items-center text-[13.5px] font-medium text-[#7ee3f7] underline underline-offset-[5px]"
        >
          {project.linkLabel}
        </a>
      </div>
    </article>
  );
}

/** Phones only: a small quote right above Angela's card, her full words one tap away, then the next project. */
export default function WorkMobile() {
  const [luminary, northwest] = PROJECTS;
  return (
    <div className="md:hidden">
      <RevealWrapper className="mt-6">
        <QuoteHeadline compact />
        <p className="mt-2 mb-4 text-center text-[12px] text-[#b4bcc8]">
          <span className="font-bold text-white">{TESTIMONIAL.name}</span>
          <span className="block">{TESTIMONIAL.role}</span>
        </p>
        <Card project={luminary}>
          <details className="group/quote mt-2">
            <summary className="flex min-h-[44px] cursor-pointer list-none items-center gap-2 text-[13.5px] font-semibold text-[#f4f3f0] [&::-webkit-details-marker]:hidden">
              <span aria-hidden="true" className="text-[#22c3e6] transition-transform group-open/quote:rotate-45">+</span>
              Read the full story
            </summary>
            <p className="mt-1 text-[13.5px] italic leading-[1.7] text-white">&ldquo;&hellip;{TESTIMONIAL.text}&rdquo;</p>
            <p className="mt-3 mb-2 text-[13px] font-light leading-[1.7] text-[#7ee3f7]">{TESTIMONIAL.story}</p>
          </details>
        </Card>
      </RevealWrapper>
      <RevealWrapper className="mt-5">
        <Card project={northwest} />
      </RevealWrapper>
    </div>
  );
}
