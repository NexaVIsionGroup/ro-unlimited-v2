'use client';

import Link from 'next/link';
import { BRAND, NAV_LINKS } from '@/lib/constants';

export default function Footer() {
  return (
    <footer className="relative bg-dark border-t border-white/5">
      <div className="max-w-[1400px] mx-auto px-6 md:px-10 py-16 md:py-24">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-8">
          {/* Brand Column */}
          <div className="flex flex-col gap-4">
            <span
              className="font-heading text-3xl font-bold text-white"
              style={{ fontFamily: 'var(--font-heading)' }}
            >
              {BRAND.name}
            </span>
            <p className="text-sm text-white/40 leading-relaxed max-w-xs">
              {BRAND.fullName} — {BRAND.tagline}. {BRAND.experience} years building
              across {BRAND.area}.
            </p>
          </div>

          {/* Nav Links */}
          <div className="flex flex-col gap-3">
            <span className="text-label mb-2">Navigation</span>
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm text-white/50 hover:text-gold transition-colors"
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/contact"
              className="text-sm text-gold hover:text-gold-light transition-colors"
            >
              Contact
            </Link>
          </div>

          {/* Contact Info */}
          <div className="flex flex-col gap-3">
            <span className="text-label mb-2">Get in Touch</span>
            <a
              href={`tel:${BRAND.phone}`}
              className="text-sm text-white/50 hover:text-white transition-colors"
            >
              {BRAND.phone}
            </a>
            <a
              href={`mailto:${BRAND.email}`}
              className="text-sm text-white/50 hover:text-white transition-colors"
            >
              {BRAND.email}
            </a>
            <p className="text-sm text-white/30 mt-2">
              {BRAND.area} / {BRAND.areaCode}
            </p>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-16 pt-8 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-white/20">
            &copy; {new Date().getFullYear()} {BRAND.fullName}. All rights reserved.
          </p>
          <p className="text-xs text-white/20">
            Website by{' '}
            <a
              href="https://nexavisiongroup.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gold/40 hover:text-gold transition-colors"
            >
              NexaVision Group
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
