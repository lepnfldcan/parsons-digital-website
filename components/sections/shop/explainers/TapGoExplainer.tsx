'use client';

import { useEffect, useRef, useState, type CSSProperties } from 'react';
import s from './explainer.module.css';

/**
 * Animated "how it works" for The Tap & Go, drawn in code so the screens stay sharp and accurate.
 * Story: a QR code → it sits on a business card at the front desk → a client scans it →
 * the Tap & Go page opens → one tap saves the contact.
 * Drawn on a fixed 300×360 canvas and scaled to fit whatever box it's given (the card's back).
 */

const W = 300;
const H = 360;

// Each step's length in ms. The last step fades out before the loop restarts.
const STEPS = [1100, 1500, 1700, 1100, 2300, 800, 2600, 500] as const;
const LAST = STEPS.length - 1;

const CAPTIONS = [
  { from: 0, text: 'Your QR code goes on business cards, your front desk or your website.' },
  { from: 2, text: 'A client scans it with their phone camera. No app needed.' },
  { from: 4, text: 'Your Tap & Go page opens: save contact, WhatsApp, booking, Instagram.' },
  { from: 5, text: 'One tap and you’re saved in their phone.' },
] as const;

const captionIndex = (step: number) => CAPTIONS.reduce((i, c, n) => (step >= c.from ? n : i), 0);

const BUTTONS = [
  { label: 'Save contact', primary: true, icon: 'M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zm-7 8a7 7 0 0 1 14 0' },
  { label: 'WhatsApp', color: '#25D366', icon: 'M12 3a9 9 0 0 0-7.8 13.5L3 21l4.6-1.2A9 9 0 1 0 12 3z' },
  { label: 'Book now', color: '#0891b2', icon: 'M5 6h14v13H5zM5 10h14M9 3v4M15 3v4' },
  { label: 'Instagram', color: '#e1306c', icon: 'M7 3h10a4 4 0 0 1 4 4v10a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V7a4 4 0 0 1 4-4zm5 13a4 4 0 1 0 0-8 4 4 0 0 0 0 8zm5-9.5h.01' },
] as const;

const ease = 'cubic-bezier(0.16, 1, 0.3, 1)';
const t = (ms = 700, delay = 0): CSSProperties => ({ transition: `all ${ms}ms ${ease} ${delay}ms` });

export default function TapGoExplainer() {
  const [step, setStep] = useState(0);
  const [scale, setScale] = useState(1);
  const [still, setStill] = useState(false);
  const boxRef = useRef<HTMLDivElement>(null);

  // Fit the fixed canvas into the available box.
  useEffect(() => {
    const el = boxRef.current;
    if (!el) return;
    const ro = new ResizeObserver(([e]) => setScale(Math.min(e.contentRect.width / W, e.contentRect.height / H)));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  // Reduced motion: show the finished state, no loop.
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setStill(true);
      setStep(6);
    }
  }, []);

  useEffect(() => {
    if (still) return;
    const id = setTimeout(() => setStep((n) => (n >= LAST ? 0 : n + 1)), STEPS[step]);
    return () => clearTimeout(id);
  }, [step, still]);

  const cap = captionIndex(step);
  const phoneUp = step >= 2 && step < LAST;
  const pageOpen = step >= 4 && step < LAST;
  const camera = step >= 2 && step <= 3;

  return (
    <div className="flex flex-col h-full w-full">
      <div ref={boxRef} className="relative flex-1 min-h-0 flex items-center justify-center overflow-hidden">
        <div
          aria-hidden="true"
          className="relative shrink-0"
          style={{ width: W, height: H, transform: `scale(${scale})`, opacity: step === LAST ? 0 : 1, ...t(450) }}
        >
          {/* Ambience: warm front-desk light + counter */}
          <div className="absolute inset-0 rounded-[18px] overflow-hidden" style={{ background: 'radial-gradient(120% 80% at 20% 10%, rgba(255,196,140,0.16), transparent 60%), radial-gradient(90% 70% at 90% 30%, rgba(52,211,153,0.10), transparent 60%), #1b222c' }}>
            <div className="absolute left-0 right-0 bottom-0" style={{ top: 226, background: 'linear-gradient(180deg, #3a2f28 0%, #2a221d 100%)', boxShadow: 'inset 0 1px 0 rgba(255,220,180,0.18)' }} />
            {/* plant + lamp silhouettes */}
            <div className="absolute" style={{ left: 18, top: 150, width: 34, height: 76, borderRadius: '50% 50% 6px 6px', background: 'radial-gradient(circle at 50% 30%, rgba(52,211,153,0.5), rgba(16,120,90,0.35))', filter: 'blur(0.5px)' }} />
            <div className="absolute" style={{ right: 26, top: 120, width: 40, height: 40, borderRadius: '50%', background: 'radial-gradient(circle, rgba(255,210,150,0.55), transparent 70%)' }} />
          </div>

          {/* Business card on a little stand */}
          <div
            className="absolute"
            style={{
              left: 50, top: 108, width: 200, height: 122,
              opacity: step === 0 ? 0 : camera || pageOpen ? 0.35 : 1,
              filter: pageOpen ? 'blur(3px)' : camera ? 'blur(1.5px)' : 'none',
              transform: step === 0 ? 'translateY(10px)' : pageOpen ? 'scale(0.9)' : 'none',
              ...t(800),
            }}
          >
            <div className="absolute inset-0 rounded-[10px]" style={{ background: '#f4f3f0', boxShadow: '0 14px 30px rgba(0,0,0,0.45)' }}>
              <div className="absolute" style={{ left: 14, top: 16, width: 26, height: 26, borderRadius: '50%', background: 'linear-gradient(135deg,#34d399,#0891b2)' }} />
              <div className="absolute" style={{ left: 14, top: 50, fontSize: 13, fontWeight: 800, color: '#1e2530', letterSpacing: '-0.01em' }}>Lumen Spa</div>
              <div className="absolute" style={{ left: 14, top: 68, fontSize: 8, color: '#7a8494' }}>Massage · Facials</div>
              <div className="absolute" style={{ left: 14, top: 92, fontSize: 7.5, fontWeight: 700, color: '#0891b2', letterSpacing: '0.06em', textTransform: 'uppercase' }}>Scan to save us →</div>
            </div>
            <div className="absolute" style={{ left: 60, right: 60, bottom: -10, height: 10, borderRadius: '0 0 6px 6px', background: 'linear-gradient(180deg, rgba(255,255,255,0.25), rgba(255,255,255,0.08))' }} />
          </div>

          {/* The QR: starts big in the middle, then settles onto the card */}
          <img
            src="/images/shop/tapgo-demo-qr.svg"
            alt=""
            className="absolute rounded-[6px]"
            style={{
              left: 170, top: 128, width: 66, height: 66,
              transform: step === 0 ? 'translate(-53px, 3px) scale(2.3)' : 'none',
              opacity: step >= 2 && step < LAST ? (pageOpen ? 0 : 0.35) : 1,
              filter: camera ? 'blur(1.5px)' : 'none',
              boxShadow: step === 0 ? '0 20px 50px rgba(0,0,0,0.5)' : 'none',
              ...t(900),
            }}
          />

          {/* Phone */}
          <div
            className="absolute"
            style={{
              left: 82, width: 136, height: 276, top: phoneUp ? (pageOpen ? 40 : 70) : 380,
              transform: phoneUp ? 'rotate(0deg)' : 'rotate(-6deg)',
              ...t(900),
            }}
          >
            <div className="absolute inset-0 rounded-[26px]" style={{ background: '#0b0d10', boxShadow: '0 24px 50px rgba(0,0,0,0.55), 0 0 0 1px rgba(244,243,240,0.12)' }} />
            <div className="absolute overflow-hidden rounded-[22px]" style={{ inset: 4, background: '#0f1318' }}>
              {/* Camera view */}
              <div className="absolute inset-0" style={{ background: 'radial-gradient(90% 60% at 50% 40%, #3a3f46, #14171c)' }}>
                <div className="absolute" style={{ left: 10, right: 10, top: 74, height: 74, borderRadius: 6, background: 'rgba(244,243,240,0.85)', filter: 'blur(0.4px)' }} />
                <img src="/images/shop/tapgo-demo-qr.svg" alt="" className="absolute rounded-[4px]" style={{ left: 40, top: 66, width: 48, height: 48, transform: 'scale(1.55)', transformOrigin: 'center' }} />
                {/* Brackets lock on during the scan */}
                <div className="absolute" style={{ left: 22, top: 48, width: 84, height: 84, transform: step >= 3 ? 'scale(0.92)' : 'scale(1.08)', ...t(400) }}>
                  {[
                    { left: 0, top: 0, borderWidth: '3px 0 0 3px', borderRadius: '8px 0 0 0' },
                    { right: 0, top: 0, borderWidth: '3px 3px 0 0', borderRadius: '0 8px 0 0' },
                    { left: 0, bottom: 0, borderWidth: '0 0 3px 3px', borderRadius: '0 0 0 8px' },
                    { right: 0, bottom: 0, borderWidth: '0 3px 3px 0', borderRadius: '0 0 8px 0' },
                  ].map((c, i) => (
                    <span key={i} className="absolute" style={{ ...c, width: 18, height: 18, borderStyle: 'solid', borderColor: step >= 3 ? '#fbbc04' : '#ffffff', transition: 'border-color 200ms' }} />
                  ))}
                  {step === 2 && !still && <span className={s.scanLine} />}
                </div>
                {/* "Open link" banner, like the phone camera shows */}
                <div
                  className="absolute flex items-center gap-1.5"
                  style={{
                    left: 10, right: 10, top: step >= 3 ? 14 : -40, padding: '7px 9px', borderRadius: 12,
                    background: 'rgba(244,243,240,0.92)', boxShadow: '0 6px 16px rgba(0,0,0,0.35)', ...t(500),
                  }}
                >
                  <span style={{ width: 16, height: 16, borderRadius: 4, background: '#0891b2', flexShrink: 0 }} />
                  <span style={{ fontSize: 7.5, lineHeight: 1.25, color: '#1e2530' }}>
                    <b style={{ display: 'block', fontSize: 8 }}>Open lumenspa.link</b>
                    Website
                  </span>
                </div>
                <div className="absolute left-0 right-0 text-center" style={{ bottom: 18, fontSize: 7.5, color: 'rgba(244,243,240,0.7)', letterSpacing: '0.12em', textTransform: 'uppercase' }}>Camera</div>
              </div>

              {/* Tap & Go page */}
              <div
                className="absolute inset-0 flex flex-col items-center text-center"
                style={{ background: '#f4f3f0', padding: '30px 12px 0', transform: pageOpen || still ? 'translateY(0)' : 'translateY(105%)', ...t(650) }}
              >
                <div style={{ width: 42, height: 42, borderRadius: '50%', background: 'linear-gradient(135deg,#34d399,#0891b2)', boxShadow: '0 4px 12px rgba(8,145,178,0.35)' }} />
                <div style={{ marginTop: 8, fontSize: 13, fontWeight: 800, color: '#1e2530', letterSpacing: '-0.01em' }}>Lumen Spa</div>
                <div style={{ fontSize: 7.5, color: '#7a8494', marginTop: 1, marginBottom: 12 }}>Massage &amp; facials · Toronto</div>
                {BUTTONS.map((b, i) => {
                  const shown = pageOpen || still;
                  const pressed = 'primary' in b && step === 5;
                  return (
                    <div
                      key={b.label}
                      className="relative w-full flex items-center justify-center gap-1.5"
                      style={{
                        marginTop: 6, padding: '7px 0', borderRadius: 9999, fontSize: 8.5, fontWeight: 700,
                        color: 'primary' in b ? '#fff' : '#1e2530',
                        background: 'primary' in b ? (pressed ? '#06728c' : '#0891b2') : '#fff',
                        border: 'primary' in b ? '1px solid #0891b2' : '1px solid rgba(30,37,48,0.12)',
                        opacity: shown ? 1 : 0,
                        transform: `${shown ? 'translateY(0)' : 'translateY(8px)'} scale(${pressed ? 0.95 : 1})`,
                        ...t(450, shown && step === 4 ? 250 + i * 120 : 0),
                      }}
                    >
                      <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke={'primary' in b ? '#fff' : b.color} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d={b.icon} /></svg>
                      {b.label}
                    </div>
                  );
                })}

                {/* Finger tap on "Save contact" */}
                {step === 5 && !still && <span className={s.tap} style={{ left: 64, top: 142 }} />}

                {/* Saved sheet */}
                <div
                  className="absolute left-0 right-0 bottom-0 flex flex-col items-center"
                  style={{
                    padding: '12px 10px 16px', borderRadius: '16px 16px 0 0', background: '#fff',
                    boxShadow: '0 -10px 24px rgba(0,0,0,0.18)',
                    transform: step >= 6 && step < LAST ? 'translateY(0)' : 'translateY(110%)', ...t(550),
                  }}
                >
                  <span className="flex items-center justify-center" style={{ width: 26, height: 26, borderRadius: '50%', background: '#10b981' }}>
                    <svg width="13" height="13" viewBox="0 0 26 26" fill="none" stroke="#fff" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round"><polyline points="5,13 11,19 21,7" /></svg>
                  </span>
                  <div style={{ marginTop: 6, fontSize: 10, fontWeight: 800, color: '#1e2530' }}>Contact saved</div>
                  <div style={{ fontSize: 7.5, color: '#7a8494', marginTop: 1 }}>Lumen Spa is in your phone</div>
                </div>
              </div>
            </div>
            <div className="absolute" style={{ left: '50%', top: 8, width: 34, height: 9, marginLeft: -17, borderRadius: 9999, background: '#0b0d10' }} />
          </div>
        </div>
      </div>

      {/* Caption + progress */}
      <div className="shrink-0 pt-3">
        <div className="flex gap-1.5 mb-2" aria-hidden="true">
          {CAPTIONS.map((c, i) => (
            <span key={c.from} className="h-[3px] flex-1 rounded-full" style={{ background: i <= cap ? '#22c3e6' : 'rgba(244,243,240,0.14)', transition: 'background 300ms' }} />
          ))}
        </div>
        <p aria-live="polite" className="min-h-[2.9em] text-[13px] leading-[1.45] text-[rgba(244,243,240,0.85)]">
          <span className="font-bold text-[#22c3e6]">{cap + 1}.</span> {CAPTIONS[cap].text}
        </p>
      </div>
    </div>
  );
}
