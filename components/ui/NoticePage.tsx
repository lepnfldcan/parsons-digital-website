import type { ReactNode } from 'react';

/** A short centred message on its own page: after paying, or when a checkout won't open. */
export default function NoticePage({ title, children, action }: { title: string; children: ReactNode; action: ReactNode }) {
  return (
    <main className="bg-[#1e2530] flex-1 flex items-center justify-center" style={{ minHeight: 'calc(100vh - 140px)' }}>
      <div className="text-center px-6 py-24 max-w-[560px] mx-auto">
        <h1
          className="text-[clamp(30px,6vw,42px)] leading-[1.15] font-extrabold text-[#f4f3f0] tracking-[-0.02em] mb-4"
          style={{ fontFamily: 'var(--font-syne), sans-serif' }}
        >
          {title}
        </h1>
        <div className="text-[17px] text-[rgba(244,243,240,0.72)] leading-[1.7] mb-9">{children}</div>
        {action}
      </div>
    </main>
  );
}
