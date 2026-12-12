import Image from 'next/image';
import RevealWrapper from '@/components/ui/RevealWrapper';
import ProjectTag from '@/components/ui/ProjectTag';
import type { Project } from '@/lib/projects';

function BrowserFrame({ project }: { project: Project }) {
  return (
    <a
      href={project.href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Visit ${project.displayUrl}`}
      className="group/frame block overflow-hidden"
      style={{
        borderRadius: '14px',
        background: '#11161d',
        border: '1px solid rgba(244,243,240,0.10)',
        boxShadow: '0 24px 50px rgba(0,0,0,0.45)',
      }}
    >
      {/* Browser bar */}
      <div className="flex items-center gap-3" style={{ height: '34px', padding: '0 12px', background: '#171c24', borderBottom: '1px solid rgba(244,243,240,0.06)' }}>
        <span aria-hidden="true" className="flex gap-1.5">
          {['#ff5f57', '#febc2e', '#28c840'].map((c) => (
            <span key={c} style={{ width: '9px', height: '9px', borderRadius: '9999px', background: c, opacity: 0.85 }} />
          ))}
        </span>
        <span
          className="flex-1 text-center truncate"
          style={{ fontSize: '11px', color: 'rgba(244,243,240,0.5)', background: 'rgba(244,243,240,0.05)', borderRadius: '6px', padding: '3px 10px', maxWidth: '260px', margin: '0 auto' }}
        >
          {project.displayUrl}
        </span>
        <span aria-hidden="true" style={{ width: '45px' }} />
      </div>
      {/* Screen */}
      <div className="relative overflow-hidden" style={{ aspectRatio: '1440 / 900' }}>
        <Image
          src={project.shot.src}
          alt={project.shot.alt}
          fill
          sizes="(min-width: 768px) 560px, 100vw"
          className="object-cover object-top transition-transform duration-700 group-hover/frame:scale-[1.02]"
          style={{ transitionTimingFunction: 'cubic-bezier(0.16, 1, 0.3, 1)' }}
        />
      </div>
    </a>
  );
}

/** One project: browser preview on top, short text below. Used in both layouts. */
export default function WorkCard({ project, mobile = false }: { project: Project; mobile?: boolean }) {
  const tags = mobile ? project.mobileTags : project.tags.slice(0, 3);
  return (
    <RevealWrapper className="h-full">
      <article className="h-full flex flex-col">
        <BrowserFrame project={project} />
        <div className="flex flex-col flex-1" style={{ paddingTop: mobile ? '20px' : '26px' }}>
          <div className="text-[10px] font-semibold tracking-[0.16em] uppercase text-[#0891b2] mb-3">{project.eyebrow}</div>
          <h3
            className="font-extrabold tracking-[-0.02em] text-[#f4f3f0] leading-[1.2] mb-4"
            style={{ fontSize: mobile ? '22px' : '24px' }}
          >
            {project.heading.join(' ')}
          </h3>
          <div className="flex flex-wrap gap-1.5 mb-5">
            {tags.map((tag) => <ProjectTag key={tag.label} tag={tag} />)}
          </div>
          {project.quote && (
            <blockquote className="border-l-2 border-[#0891b2] pl-4 mb-5">
              <p className="text-[13px] font-medium text-[rgba(244,243,240,0.8)] leading-[1.6] italic mb-1.5">&ldquo;{project.quote.text}&rdquo;</p>
              <footer className="text-[11.5px] text-[#7a8494]">{project.quote.attribution}</footer>
            </blockquote>
          )}
          {!project.quote && project.story && (
            <div className="border-l-2 border-[#0891b2] pl-4 mb-5">
              <p className="text-[13px] font-medium text-[rgba(244,243,240,0.8)] leading-[1.6]">{project.story}</p>
            </div>
          )}
          <a
            href={project.href}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-auto inline-flex items-center gap-2 text-[13px] font-semibold text-[#0891b2] no-underline hover:underline"
          >
            Visit the site
            <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true">
              <path d="M2 10L10 2M10 2H5M10 2v5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </a>
        </div>
      </article>
    </RevealWrapper>
  );
}
