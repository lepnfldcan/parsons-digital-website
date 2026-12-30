'use client';

import { useState, useEffect } from 'react';
import { usePathname } from 'next/navigation';
import Link from 'next/link';

export default function Nav() {
  const [isScrolled, setIsScrolled] = useState(false);
  const pathname = usePathname();
  // Light-background pages (e.g. the /2027 flyer) need the nav solid from the top,
  // or the near-white wordmark is invisible. Keep every other page transparent at the top.
  const lightPage = pathname.startsWith('/2027');

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 60);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-[100] px-[60px] py-6 hidden md:flex items-center justify-between transition-[background,padding] duration-[400ms] ${
        isScrolled
          ? 'bg-[rgba(30,37,48,0.95)] backdrop-blur-md !py-4 border-b border-[rgba(244,243,240,0.08)]'
          : lightPage
            ? 'bg-[rgba(30,37,48,0.97)] backdrop-blur-md border-b border-[rgba(244,243,240,0.08)]'
            : 'bg-transparent'
      }`}
    >
      {/* Logo lockup */}
      <Link href="/" style={{ display: 'flex', alignItems: 'center', gap: '22px', textDecoration: 'none' }}>

        {/* 48px mark — lifted with a soft shadow + top highlight. Letters intentionally spill past the square (brand design), same proportions as the mobile hero mark. */}
        <div style={{
          width: '48px',
          height: '48px',
          background: 'linear-gradient(160deg, #343c4c 0%, #2b3240 55%, #252b37 100%)',
          borderRadius: '10px',
          boxShadow: '0 8px 20px rgba(0,0,0,0.35), 0 0 0 1px rgba(244,243,240,0.08), inset 0 1px 0 rgba(255,255,255,0.10)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          flexShrink: 0,
        }}>
          <div style={{
            display: 'flex',
            alignItems: 'center',
            fontFamily: 'Syne, sans-serif',
            fontWeight: 800,
            fontSize: '20px',
            color: '#f4f3f0',
            letterSpacing: '-0.03em',
            gap: '3px',
            padding: '0 5px',
          }}>
            <span>P</span>
            <div style={{
              width: '2.5px',
              height: '16px',
              background: '#0891b2',
              transform: 'rotate(14deg)',
              borderRadius: '99px',
              flexShrink: 0,
            }} />
            <span>D</span>
          </div>
        </div>

        {/* Wordmark */}
        <div style={{ display: 'flex', alignItems: 'baseline', gap: 0 }}>
          <span style={{
            fontFamily: '"Plus Jakarta Sans", sans-serif',
            fontWeight: 800,
            fontSize: '20px',
            color: '#f4f3f0',
            letterSpacing: '-0.02em',
          }}>Parsons</span>
          <span style={{
            fontFamily: '"Plus Jakarta Sans", sans-serif',
            fontWeight: 800,
            fontSize: '20px',
            color: '#0891b2',
            margin: '0 2px',
          }}>/</span>
          <span style={{
            fontFamily: '"Plus Jakarta Sans", sans-serif',
            fontWeight: 300,
            fontSize: '20px',
            color: '#f4f3f0',
            letterSpacing: '-0.01em',
          }}>Digital</span>
        </div>

      </Link>

      {/* Links + CTA */}
      <div className="flex items-center gap-8">
      <a
        href="/2027"
        className="text-[13px] font-semibold text-[#ff8a3d] no-underline transition-colors duration-200 hover:text-[#f4f3f0]"
      >
        2027 flyer
      </a>
      <a
        href="/#services"
        className="text-[13px] font-medium text-[rgba(244,243,240,0.55)] no-underline transition-colors duration-200 hover:text-[#f4f3f0]"
      >
        Pricing
      </a>
      <a
        href="/#faq"
        className="text-[13px] font-medium text-[rgba(244,243,240,0.6)] no-underline transition-colors duration-200 hover:text-[#0891b2]"
      >
        FAQ
      </a>
      <a
        href="/#contact"
        className="text-[13px] font-semibold text-[#f4f3f0] no-underline px-5 py-[9px] border border-[rgba(244,243,240,0.2)] rounded-md transition-[border-color,color] duration-200 hover:border-[#0891b2] hover:text-[#0891b2]"
      >
        Get in Touch
      </a>
      </div>
    </nav>
  );
}
