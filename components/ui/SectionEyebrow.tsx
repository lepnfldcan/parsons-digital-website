import type { ReactNode } from 'react';

interface SectionEyebrowProps {
  /** Section number, shown before the label on phones only ("03 — Shop"). */
  num?: string;
  children: ReactNode;
  /** Bottom margin on phones. */
  mobileMb?: string;
  /** Bottom margin from md (defaults to the SectionLabel spacing). */
  desktopMb?: string;
  center?: boolean;
  className?: string;
}

/**
 * Section label for merged (responsive) sections. Phones: small cyan "03 — Shop" eyebrow.
 * md and up: the grey SectionLabel with a short trailing rule.
 */
export default function SectionEyebrow({ num, children, mobileMb = 'mb-2.5', desktopMb = 'md:mb-5', center = false, className = '' }: SectionEyebrowProps) {
  return (
    <div
      className={`flex items-center gap-3 ${center ? 'justify-center' : ''} ${mobileMb} ${desktopMb} text-[9px] md:text-[10px] font-extrabold md:font-medium tracking-[0.22em] md:tracking-[0.18em] uppercase text-[rgba(8,145,178,0.5)] md:text-[#7a8494] ${className}`}
    >
      <span>
        {num && <span className="md:hidden">{num} — </span>}
        {children}
      </span>
      <div aria-hidden="true" className="hidden md:block flex-1 h-px bg-[rgba(244,243,240,0.08)] max-w-[60px]" />
    </div>
  );
}
