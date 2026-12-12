'use client';

import { useEffect, useRef, useState, type CSSProperties, type FormEvent } from 'react';
import GenieBot from '@/components/genie/GenieBot';
import { GENIE_INTENTS, matchIntent, type GenieIntent } from '@/lib/genie';
import { GENIE_EVENT } from '@/components/sections/shop/FlipTile';
import { CONTACT } from '@/lib/contact';
import { playBoops } from '@/components/genie/boop';

type Msg = { from: 'bot' | 'user'; text: string; noMatch?: boolean };

const GREETING: Msg = { from: 'bot', text: "Hi! I'm Lele. What do you need help with?" };

function goTo(intent: GenieIntent) {
  const t = intent.target;
  if (t.kind === 'tile') {
    window.dispatchEvent(new CustomEvent(GENIE_EVENT, { detail: { target: t.id } }));
    return;
  }
  const el = [...document.querySelectorAll<HTMLElement>(`[data-genie-section="${t.id}"]`)].find((n) => n.offsetParent !== null);
  if (!el) return;
  el.scrollIntoView({ behavior: 'smooth', block: 'center' });
  setTimeout(() => el.classList.add('genie-glow-section'), 600);
  setTimeout(() => el.classList.remove('genie-glow-section'), 4400);
}

export default function Genie() {
  const [open, setOpen] = useState(false);
  const [teaser, setTeaser] = useState(false);
  const [msgs, setMsgs] = useState<Msg[]>([GREETING]);
  const [text, setText] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLDivElement>(null);

  // Teaser rises in on every page load.
  useEffect(() => {
    const t = setTimeout(() => setTeaser(true), 2200);
    return () => clearTimeout(t);
  }, []);

  // Phones: the teaser sits near the top of the screen, so tuck it away once the visitor scrolls.
  useEffect(() => {
    const onScroll = () => {
      if (window.innerWidth < 768 && window.scrollY > 150) setTeaser(false);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    // Desktop only: on phones, focusing would pop the keyboard over the pills.
    if (window.matchMedia('(min-width: 768px)').matches) inputRef.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  useEffect(() => {
    listRef.current?.scrollTo({ top: listRef.current.scrollHeight, behavior: 'smooth' });
  }, [msgs]);

  // Every open is a fresh start: greeting + pills, empty input, a little robot chatter.
  const openPanel = () => {
    setMsgs([GREETING]);
    setText('');
    setOpen(true);
    setTeaser(false);
    playBoops();
  };

  const choose = (intent: GenieIntent, userText = intent.pill) => {
    setMsgs((m) => [...m, { from: 'user', text: userText }, { from: 'bot', text: intent.reply }]);
    setTimeout(() => {
      setOpen(false);
      goTo(intent);
    }, 1000);
  };

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const q = text.trim();
    if (!q) return;
    setText('');
    const intent = matchIntent(q);
    if (intent) return choose(intent, q);
    setMsgs((m) => [...m, { from: 'user', text: q }, { from: 'bot', text: "Hmm, I'm not sure about that one. Try one of these, or message Liam directly.", noMatch: true }]);
  };

  const showPills = msgs[msgs.length - 1]?.from === 'bot' && (msgs.length === 1 || msgs[msgs.length - 1].noMatch);

  return (
    <div className="fixed z-[90] right-5 top-[92px] md:top-auto md:right-7 md:bottom-7 flex flex-col-reverse md:flex-col items-end gap-3">
      {/* Chat panel */}
      {open && (
        <div
          role="dialog"
          aria-label="Lele, the Parsons Digital helper"
          className="genie-pop flex flex-col overflow-hidden"
          style={{
            width: 'min(370px, calc(100vw - 32px))', maxHeight: 'min(560px, calc(100vh - 170px))',
            borderRadius: '20px', background: 'rgba(30,37,48,0.92)',
            backdropFilter: 'blur(18px) saturate(140%)', WebkitBackdropFilter: 'blur(18px) saturate(140%)',
            // Soft amber edge glow (the Premium-card orange) to lift the panel off the page
            border: '1px solid rgba(245,158,11,0.32)', boxShadow: '0 30px 70px rgba(0,0,0,0.5), 0 0 0 4px rgba(245,158,11,0.05), 0 0 32px rgba(245,158,11,0.16)',
          }}
        >
          <div className="flex items-center gap-3 px-4 py-3" style={{ borderBottom: '1px solid rgba(244,243,240,0.08)' }}>
            <GenieBot size={34} />
            <div className="flex-1">
              <div className="text-[14px] font-bold text-[#f4f3f0] leading-tight">Lele</div>
              <div className="text-[11px] text-[#7a8494]">Tell me what you need. I&apos;ll show you.</div>
            </div>
            <button type="button" onClick={() => setOpen(false)} aria-label="Close Lele" className="rounded-full p-2 text-[#7a8494] hover:text-[#f4f3f0] hover:bg-[rgba(244,243,240,0.08)] transition-colors">
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true"><path d="M3 3l8 8M11 3l-8 8" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" /></svg>
            </button>
          </div>

          <div ref={listRef} className="flex-1 overflow-y-auto px-4 py-4 flex flex-col gap-2.5" aria-live="polite">
            {msgs.map((m, i) => (
              <div
                key={i}
                className={`max-w-[85%] text-[13.5px] leading-[1.5] ${m.from === 'user' ? 'self-end' : 'self-start'}`}
                style={{
                  padding: '9px 13px', borderRadius: m.from === 'user' ? '14px 14px 4px 14px' : '14px 14px 14px 4px',
                  background: m.from === 'user' ? '#0891b2' : 'rgba(244,243,240,0.07)', color: '#f4f3f0',
                }}
              >
                {m.text}
              </div>
            ))}
            {showPills && (
              <div className="flex flex-wrap gap-2 mt-1">
                {GENIE_INTENTS.map((intent) => (
                  <button
                    key={intent.id}
                    type="button"
                    onClick={() => choose(intent)}
                    className="genie-pill text-left text-[12.5px] font-medium text-[#f4f3f0] rounded-full"
                    style={{
                      '--pill-color': intent.glow.color,
                      '--pill-border': intent.glow.gradient ?? intent.glow.color,
                    } as CSSProperties}
                  >
                    {intent.pill}
                  </button>
                ))}
              </div>
            )}
            {msgs[msgs.length - 1]?.noMatch && (
              <a href={CONTACT.whatsapp} target="_blank" rel="noopener noreferrer" className="self-start text-[12.5px] font-semibold text-[#0891b2] hover:underline">
                Message Liam on WhatsApp →
              </a>
            )}
          </div>

          <form onSubmit={submit} className="flex items-center gap-2 p-3" style={{ borderTop: '1px solid rgba(244,243,240,0.08)' }}>
            <label htmlFor="genie-input" className="sr-only">Describe what you need</label>
            <input
              id="genie-input"
              ref={inputRef}
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder="Or type it, e.g. “a QR code”"
              autoComplete="off"
              className="flex-1 bg-[rgba(244,243,240,0.06)] text-[13.5px] text-[#f4f3f0] placeholder:text-[#7a8494] rounded-xl px-3.5 py-2.5 outline-none focus:ring-1 focus:ring-[#0891b2]"
              style={{ border: '1px solid rgba(244,243,240,0.1)' }}
            />
            <button type="submit" aria-label="Send" className="shrink-0 inline-flex items-center justify-center rounded-xl bg-[#0891b2] hover:bg-[#0779a0] transition-colors" style={{ width: '40px', height: '40px' }}>
              <svg width="15" height="15" viewBox="0 0 14 14" fill="none" aria-hidden="true"><path d="M3 7h8M7 3l4 4-4 4" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>
            </button>
          </form>
        </div>
      )}

      {/* Teaser + genie, side by side */}
      <div className="flex items-center gap-3">
        {teaser && !open && (
          <div className="genie-rise flex items-center gap-1" style={{ padding: '9px 8px 9px 14px', borderRadius: '14px', background: 'rgba(30,37,48,0.92)', border: '1px solid rgba(34,195,230,0.35)', boxShadow: '0 10px 30px rgba(0,0,0,0.35), 0 0 24px rgba(34,195,230,0.12)', backdropFilter: 'blur(12px)', WebkitBackdropFilter: 'blur(12px)' }}>
            <button type="button" onClick={openPanel} className="text-left text-[13px] font-medium text-[#f4f3f0] leading-snug">
              <span className="md:hidden">Not sure where to start?<br /><span className="text-[#22c3e6] font-semibold">Tap me.</span></span>
              <span className="hidden md:inline">Don&apos;t know where to start?<br /><span className="text-[#22c3e6] font-semibold">Ask Lele.</span></span>
            </button>
            <button type="button" onClick={() => setTeaser(false)} aria-label="Dismiss" className="self-start rounded-full p-1 text-[#7a8494] hover:text-[#f4f3f0]">
              <svg width="10" height="10" viewBox="0 0 14 14" fill="none" aria-hidden="true"><path d="M3 3l8 8M11 3l-8 8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" /></svg>
            </button>
          </div>
        )}
        {/* The genie */}
        <button
          type="button"
          onClick={() => (open ? setOpen(false) : openPanel())}
          aria-label={open ? 'Close Lele' : 'Open Lele, the helper'}
          aria-expanded={open}
          className="relative inline-flex items-center justify-center rounded-full w-[52px] h-[52px] md:w-[68px] md:h-[68px]"
        >
          <span aria-hidden="true" className="genie-pulse absolute inset-0 rounded-full" style={{ background: 'radial-gradient(circle, rgba(34,195,230,0.45) 0%, transparent 70%)' }} />
          <span aria-hidden="true" className="absolute inset-1 rounded-full" style={{ background: 'radial-gradient(circle at 50% 40%, rgba(34,195,230,0.22), rgba(30,37,48,0.9) 70%)', border: '1px solid rgba(34,195,230,0.35)', boxShadow: '0 12px 30px rgba(0,0,0,0.45), 0 0 26px rgba(34,195,230,0.35)' }} />
          <span aria-hidden="true" className="md:hidden genie-pulse absolute -inset-3 rounded-full" style={{ background: 'radial-gradient(circle, rgba(34,195,230,0.6) 0%, rgba(34,195,230,0.15) 45%, transparent 70%)' }} />
          <span className="genie-hover relative"><span className="block scale-[0.74] md:scale-100"><GenieBot size={46} /></span></span>
        </button>
      </div>
    </div>
  );
}
