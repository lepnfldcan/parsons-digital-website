import Image from 'next/image';
import type { CSSProperties } from 'react';

/**
 * Current-generation iPhone (19.5:9, 393×852pt screen) drawn in CSS.
 * All inner sizes use container-query units (cqw) so the phone scales cleanly.
 * `src` must be a 393×798pt render (status bar is drawn here, above it).
 */

type Props = { src: string; alt: string; statusBg: string; sizes: string };

const sideBtn = (style: CSSProperties): CSSProperties => ({
  position: 'absolute', width: '1.4%', borderRadius: '2px',
  background: 'linear-gradient(90deg, #3a3e45, #8d939c 50%, #3a3e45)', ...style,
});

function StatusIcons() {
  return (
    <svg viewBox="0 0 68 12" style={{ height: '100%', width: 'auto' }} fill="#fff" aria-hidden="true">
      {/* Signal */}
      <rect x="0" y="8" width="3" height="4" rx="0.7" />
      <rect x="4.5" y="6" width="3" height="6" rx="0.7" />
      <rect x="9" y="3.5" width="3" height="8.5" rx="0.7" />
      <rect x="13.5" y="1" width="3" height="11" rx="0.7" />
      {/* Wi-Fi */}
      <path d="M29 3.2a10 10 0 0 1 12 0l-1.3 1.5a8 8 0 0 0-9.4 0Z M31.4 6a6 6 0 0 1 7.2 0l-1.3 1.5a4 4 0 0 0-4.6 0Z M33.8 8.8a2.2 2.2 0 0 1 2.4 0L35 10.3Z" transform="translate(-3 0.5)" />
      {/* Battery */}
      <rect x="44.5" y="1" width="20" height="10" rx="3" fill="none" stroke="#fff" strokeOpacity="0.45" strokeWidth="1" />
      <rect x="46" y="2.5" width="15.5" height="7" rx="1.8" />
      <path d="M65.5 4.3v3.4a1.6 1.6 0 0 0 0-3.4Z" fillOpacity="0.45" />
    </svg>
  );
}

export default function ModernPhone({ src, alt, statusBg, sizes }: Props) {
  return (
    <div style={{ position: 'relative' }}>
      {/* Side buttons: action + volume (left), side button (right) */}
      <span aria-hidden="true" style={sideBtn({ left: '-1%', top: '17%', height: '4.5%' })} />
      <span aria-hidden="true" style={sideBtn({ left: '-1%', top: '25%', height: '8%' })} />
      <span aria-hidden="true" style={sideBtn({ left: '-1%', top: '35%', height: '8%' })} />
      <span aria-hidden="true" style={sideBtn({ right: '-1%', top: '27%', height: '12%' })} />

      {/* Titanium band */}
      <div
        style={{
          padding: '1.2%', borderRadius: '16.5% / 7.8%',
          background: 'linear-gradient(145deg, #a7adb6 0%, #5b6068 22%, #2a2d32 55%, #6e747d 85%, #a3a9b2 100%)',
          boxShadow: '0 40px 70px rgba(0,0,0,0.6), 0 16px 40px rgba(8,145,178,0.20)',
        }}
      >
        {/* Black glass bezel */}
        <div style={{ padding: '3.2%', borderRadius: '15.6% / 7.4%', background: '#030405', boxShadow: 'inset 0 0 0 1px rgba(255,255,255,0.05)' }}>
          {/* Screen */}
          <div
            style={{
              position: 'relative', overflow: 'hidden', borderRadius: '13.5% / 6.2%',
              aspectRatio: '393 / 852', background: statusBg, containerType: 'inline-size',
            }}
          >
            {/* Status bar */}
            <div
              style={{
                position: 'absolute', top: 0, left: 0, right: 0, height: '13.74cqw', background: statusBg, zIndex: 2,
                display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '1.5cqw 8cqw 0 9.5cqw',
              }}
            >
              <span style={{ fontSize: '4.3cqw', fontWeight: 600, color: '#fff', letterSpacing: '-0.01em', fontFamily: '-apple-system, "SF Pro Text", "Plus Jakarta Sans", sans-serif' }}>9:41</span>
              <span style={{ height: '3.1cqw', display: 'flex' }}><StatusIcons /></span>
            </div>

            {/* Site render (393×798pt) */}
            <div style={{ position: 'absolute', top: '13.74cqw', left: 0, right: 0, bottom: 0 }}>
              <Image src={src} alt={alt} fill sizes={sizes} style={{ objectFit: 'cover', objectPosition: 'top' }} />
            </div>

            {/* Dynamic island */}
            <span
              aria-hidden="true"
              style={{ position: 'absolute', top: '2.8cqw', left: '50%', transform: 'translateX(-50%)', width: '32cqw', height: '9.4cqw', borderRadius: '9999px', background: '#000', zIndex: 3 }}
            />
            {/* Home indicator */}
            <span
              aria-hidden="true"
              style={{ position: 'absolute', bottom: '2cqw', left: '50%', transform: 'translateX(-50%)', width: '35cqw', height: '1.3cqw', borderRadius: '9999px', background: 'rgba(20,20,20,0.75)', zIndex: 3 }}
            />
            {/* Glass glare */}
            <div
              aria-hidden="true"
              className="absolute inset-0 pointer-events-none"
              style={{ background: 'linear-gradient(118deg, rgba(255,255,255,0.12) 0%, rgba(255,255,255,0.03) 30%, transparent 45%)', zIndex: 4 }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
