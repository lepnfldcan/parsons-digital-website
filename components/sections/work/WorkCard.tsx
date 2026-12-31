import Image from 'next/image';
import RevealWrapper from '@/components/ui/RevealWrapper';
import { LOCKUPS } from '@/components/sections/work/brands';
import type { Project } from '@/lib/projects';

/** One project: the whole page as it opens on a laptop, then the client's name and what was built. */
export default function WorkCard({ project, className = '' }: { project: Project; className?: string }) {
  const Lockup = LOCKUPS[project.id];
  return (
    <RevealWrapper className={className}>
      <article className="group max-md:rounded-2xl max-md:border max-md:border-[rgba(244,243,240,0.1)] max-md:bg-[rgba(244,243,240,0.03)] max-md:p-4 max-md:pb-2">
        <a href={project.href} target="_blank" rel="noopener noreferrer" aria-hidden="true" tabIndex={-1} className="relative block aspect-[16/10] overflow-hidden rounded-lg shadow-[0_28px_60px_-22px_rgba(0,0,0,0.7),0_0_44px_-14px_rgba(126,227,247,0.22)] max-md:shadow-none">
          <Image
            src={project.shot.src}
            alt={project.shot.alt}
            fill
            sizes="(min-width: 768px) 360px, 85vw"
            quality={85}
            className="object-cover object-top transition-transform duration-700 group-hover:scale-[1.02]"
          />
        </a>
        <h3 className="mt-4 md:mt-6 mb-0"><Lockup /></h3>
        <p className="mt-2.5 text-[13px] text-[#a3adbb]">{project.descriptor}</p>
        <ul className="mt-2.5 flex list-none flex-col p-0 text-[13.5px] font-light leading-[1.75] text-[#dfe3e8]">
          {project.bullets.map((b) => <li key={b}>{b}</li>)}
        </ul>
        <a
          href={project.href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${project.name}: ${project.linkLabel} (opens in a new tab)`}
          className="mt-2 inline-flex min-h-[44px] items-center text-[13.5px] font-medium text-[#7ee3f7] underline decoration-[rgba(126,227,247,0.4)] underline-offset-[5px] hover:decoration-current"
        >
          {project.linkLabel}
        </a>
      </article>
    </RevealWrapper>
  );
}
