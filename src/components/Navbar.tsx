'use client';

import { useRef, useEffect, useState } from 'react';
import Link from 'next/link';
import { gsap, ScrollTrigger } from '@/lib/gsap-config';
import { NAV_LINKS, NAV_CTA, BRAND } from '@/lib/constants';

export default function Navbar() {
  const navRef = useRef<HTMLElement>(null);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (!navRef.current) return;

    // Navbar starts transparent, gains background on scroll
    ScrollTrigger.create({
      trigger: document.body,
      start: 'top -80px',
      onEnter: () => {
        gsap.to(navRef.current, {
          backgroundColor: 'rgba(13, 13, 13, 0.95)',
          backdropFilter: 'blur(20px)',
          duration: 0.4,
        });
      },
      onLeaveBack: () => {
        gsap.to(navRef.current, {
          backgroundColor: 'rgba(13, 13, 13, 0)',
          backdropFilter: 'blur(0px)',
          duration: 0.4,
        });
      },
    });

    return () => ScrollTrigger.getAll().forEach((t) => t.kill());
  }, []);

  return (
    <nav
      ref={navRef}
      className="fixed top-0 left-0 right-0 z-50 transition-colors"
      style={{ backgroundColor: 'rgba(13, 13, 13, 0)' }}
    >
      <div className="max-w-[1400px] mx-auto px-6 md:px-10 flex items-center justify-between h-20">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 group">
          <span
            className="font-heading text-2xl font-bold tracking-tight text-white group-hover:text-gold transition-colors"
            style={{ fontFamily: 'var(--font-heading)' }}
          >
            RoU
          </span>
        </Link>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-white/70 hover:text-white transition-colors"
              style={{ fontFamily: 'var(--font-body)', letterSpacing: '0.05em' }}
            >
              {link.label}
            </Link>
          ))}
          <Link
            href={NAV_CTA.href}
            className="btn-primary text-xs"
          >
            {NAV_CTA.label}
          </Link>
        </div>

        {/* Mobile Hamburger */}
        <button
          className="md:hidden flex flex-col gap-1.5 w-8 h-8 items-center justify-center"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          <span
            className={`block w-6 h-0.5 bg-white transition-transform duration-300 ${
              menuOpen ? 'rotate-45 translate-y-2' : ''
            }`}
          />
          <span
            className={`block w-6 h-0.5 bg-white transition-opacity duration-300 ${
              menuOpen ? 'opacity-0' : ''
            }`}
          />
          <span
            className={`block w-6 h-0.5 bg-white transition-transform duration-300 ${
              menuOpen ? '-rotate-45 -translate-y-2' : ''
            }`}
          />
        </button>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden bg-dark/98 backdrop-blur-xl border-t border-white/5">
          <div className="flex flex-col px-6 py-8 gap-6">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-lg font-heading uppercase tracking-wider text-white/80 hover:text-gold transition-colors"
                onClick={() => setMenuOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            <Link
              href={NAV_CTA.href}
              className="btn-primary self-start mt-2"
              onClick={() => setMenuOpen(false)}
            >
              {NAV_CTA.label}
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}
