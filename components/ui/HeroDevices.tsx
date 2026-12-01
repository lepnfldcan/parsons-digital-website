import Image from 'next/image';
import type { CSSProperties, ReactNode } from 'react';
import ModernPhone from '@/components/ui/ModernPhone';

/**
 * Desktop hero visual (xl and up): real client work staged like a product shot.
 * Laptop shows Luminary, phone shows Northwest Vet. Pure CSS hardware, no images
 * beyond the two site screenshots.
 */

const EASE = 'cubic-bezier(0.16, 1, 0.3, 1)';

function ProofTag({ title, sub, style, delay }: { title: string; sub: string; style: CSSProperties; delay: string }) {
  return (
    <div className="absolute z-20 hero-rise" style={{ ...style, animationDelay: delay }}>
      <div
        style={{
          display: 'flex', alignItems: 'center', gap: '10px',
          padding: '9px 14px 9px 11px', borderRadius: '12px',
          background: 'rgba(30,37,48,0.62)',
          backdropFilter: 'blur(14px) saturate(140%)', WebkitBackdropFilter: 'blur(14px) saturate(140%)',
          border: '1px solid rgba(244,243,240,0.12)',
          boxShadow: '0 12px 30px rgba(0,0,0,0.35), inset 0 1px 0 rgba(255,255,255,0.06)',
          whiteSpace: 'nowrap',
        }}
      >
        <span aria-hidden="true" style={{ position: 'relative', width: '8px', height: '8px' }}>
          <span style={{ position: 'absolute', inset: 0, borderRadius: '9999px', background: '#0891b2' }} />
          <span style={{ position: 'absolute', inset: '-4px', borderRadius: '9999px', background: 'rgba(8,145,178,0.25)' }} />
        </span>
        <span style={{ display: 'flex', flexDirection: 'column', lineHeight: 1.25 }}>
          <span style={{ fontSize: '12px', fontWeight: 700, color: '#f4f3f0', letterSpacing: '-0.005em' }}>{title}</span>
          <span style={{ fontSize: '10.5px', fontWeight: 400, color: '#7a8494' }}>{sub}</span>
        </span>
      </div>
    </div>
  );
}

function Glare() {
  return (
    <div
      aria-hidden="true"
      className="absolute inset-0 pointer-events-none"
      style={{ background: 'linear-gradient(118deg, rgba(255,255,255,0.13) 0%, rgba(255,255,255,0.04) 28%, transparent 42%)', zIndex: 2 }}
    />
  );
}

function Laptop() {
  return (
    <div style={{ transform: 'rotateY(-11deg) rotateX(4deg)', transformStyle: 'preserve-3d' }}>
      {/* Lid: aluminium edge → black glass bezel → screen */}
      <div
        style={{
          padding: '1.5px', borderRadius: '16px 16px 4px 4px',
          background: 'linear-gradient(160deg, #6b717b 0%, #2b2f36 40%, #15171b 100%)',
          boxShadow: '0 40px 80px rgba(0,0,0,0.55), 0 0 0 1px rgba(0,0,0,0.4)',
        }}
      >
        <div style={{ position: 'relative', padding: '11px 11px 13px', borderRadius: '15px 15px 3px 3px', background: '#050608' }}>
          {/* Camera */}
          <span aria-hidden="true" style={{ position: 'absolute', top: '4px', left: '50%', transform: 'translateX(-50%)', width: '4px', height: '4px', borderRadius: '9999px', background: '#1d2530', boxShadow: 'inset 0 0 1px rgba(80,140,200,0.6)' }} />
          <div style={{ position: 'relative', borderRadius: '3px', overflow: 'hidden', aspectRatio: '1440 / 900', background: '#fdfcf8' }}>
            <Image
              src="/luminary-desktop-preview.png"
              alt="Luminary Integrative Health website on a laptop"
              fill
              sizes="(min-width: 1280px) 560px, 1px"
              style={{ objectFit: 'cover', objectPosition: 'top' }}
            />
            <Glare />
          </div>
        </div>
      </div>
      {/* Hinge */}
      <div aria-hidden="true" style={{ height: '5px', margin: '0 1.5%', background: 'linear-gradient(180deg, #0b0c0f 0%, #2a2e35 100%)' }} />
      {/* Deck */}
      <div
        aria-hidden="true"
        style={{
          position: 'relative', height: '13px', margin: '0 -7%',
          borderRadius: '0 0 18px 18px / 0 0 13px 13px',
          background: 'linear-gradient(180deg, #8a909a 0%, #4d525b 18%, #2c3037 60%, #17191d 100%)',
          boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.35), 0 2px 0 rgba(0,0,0,0.5)',
        }}
      >
        <div style={{ position: 'absolute', top: 0, left: '50%', transform: 'translateX(-50%)', width: '15%', height: '5px', borderRadius: '0 0 7px 7px', background: 'linear-gradient(180deg, #1c1f24, #33373e)' }} />
      </div>
    </div>
  );
}

function Phone() {
  return (
    <div style={{ transform: 'rotateY(14deg) rotateZ(-2deg)', transformStyle: 'preserve-3d' }}>
      <ModernPhone
        src="/northwest-vet-iphone.png"
        alt="Northwest Veterinary Clinic website on an iPhone"
        statusBg="#1c2f26"
        sizes="(min-width: 1280px) 150px, 1px"
      />
    </div>
  );
}

function Layer({ children, style, delay, className = '' }: { children: ReactNode; style: CSSProperties; delay: string; className?: string }) {
  return (
    <div className={`absolute hero-rise ${className}`} style={{ ...style, animationDelay: delay }}>
      {children}
    </div>
  );
}

export default function HeroDevices() {
  return (
    <a
      href="#work"
      aria-label="See recent work: Luminary Integrative Health and Northwest Veterinary Clinic"
      className="group relative block w-full max-w-[560px] ml-auto"
      style={{ aspectRatio: '560 / 450', perspective: '1800px' }}
    >
      {/* Ambient cyan glow */}
      <div
        aria-hidden="true"
        className="absolute pointer-events-none"
        style={{
          inset: '5% 0 5% 10%', borderRadius: '50%',
          background: 'radial-gradient(ellipse at 55% 50%, rgba(8,145,178,0.30) 0%, rgba(8,145,178,0.10) 40%, transparent 70%)',
          filter: 'blur(60px)',
        }}
      />
      {/* Floor shadow */}
      <div
        aria-hidden="true"
        className="absolute pointer-events-none"
        style={{ left: '20%', right: '2%', bottom: '17%', height: '40px', borderRadius: '50%', background: 'radial-gradient(ellipse, rgba(0,0,0,0.55) 0%, transparent 70%)', filter: 'blur(14px)' }}
      />

      {/* Laptop */}
      <Layer style={{ top: '8%', right: '3.5%', width: '79%' }} delay="0.15s">
        <div className="transition-transform duration-700 group-hover:-translate-y-1.5" style={{ transitionTimingFunction: EASE }}>
          <Laptop />
        </div>
      </Layer>

      {/* Phone */}
      <Layer style={{ left: '1%', bottom: '3%', width: '20%', zIndex: 10 }} delay="0.4s">
        <div className="hero-float">
          <div className="transition-transform duration-700 group-hover:-translate-y-2.5" style={{ transitionTimingFunction: EASE }}>
            <Phone />
          </div>
        </div>
      </Layer>

      <ProofTag title="Luminary Integrative Health" sub="Direct primary care · Custom Next.js" style={{ top: '0%', left: '30%' }} delay="0.75s" />
      <ProofTag title="Northwest Veterinary" sub="Veterinary clinic · Custom Next.js" style={{ left: '27.5%', bottom: '4%' }} delay="0.95s" />
    </a>
  );
}
