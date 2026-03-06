'use client';

import { useRef, useEffect } from 'react';
import { gsap, ScrollTrigger, prefersReducedMotion } from '@/lib/gsap-config';
import { BRAND } from '@/lib/constants';

export default function HeroIntro() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const subRef = useRef<HTMLParagraphElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);
  const badgeRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (prefersReducedMotion() || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ delay: 0.3 });

      // Gold line draws across
      tl.fromTo(
        lineRef.current,
        { scaleX: 0 },
        { scaleX: 1, duration: 1.2, ease: 'expo.out' }
      );

      // Badge slides in
      tl.fromTo(
        badgeRef.current,
        { x: -60, opacity: 0 },
        { x: 0, opacity: 1, duration: 0.8, ease: 'power3.out' },
        '-=0.6'
      );

      // Heading drops in
      tl.fromTo(
        headingRef.current,
        { y: 80, opacity: 0 },
        { y: 0, opacity: 1, duration: 1, ease: 'power3.out' },
        '-=0.5'
      );

      // Subtitle fades up
      tl.fromTo(
        subRef.current,
        { y: 40, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8, ease: 'power3.out' },
        '-=0.4'
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="section-panel section-panel--dark relative flex items-center justify-center"
      style={{ minHeight: '100vh' }}
    >
      {/* Dark gradient background — placeholder for video */}
      <div className="absolute inset-0 bg-gradient-to-b from-dark via-black/80 to-dark z-0" />

      {/* Blueprint grid overlay */}
      <div
        className="absolute inset-0 z-[1] opacity-[0.03]"
        style={{
          backgroundImage:
            'linear-gradient(rgba(201,168,76,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(201,168,76,0.3) 1px, transparent 1px)',
          backgroundSize: '60px 60px',
        }}
      />

      <div className="section-content relative z-10 flex flex-col items-start justify-center min-h-screen py-32">
        {/* Badge */}
        <div
          ref={badgeRef}
          className="text-label mb-6 opacity-0"
        >
          Experts since 1997
        </div>

        {/* Gold accent line */}
        <div
          ref={lineRef}
          className="gold-line w-24 mb-8"
          style={{ transform: 'scaleX(0)' }}
        />

        {/* Hero Heading */}
        <h1
          ref={headingRef}
          className="heading-hero max-w-[900px] mb-8 opacity-0"
        >
          {BRAND.fullName} is a full-service contractor &amp; developer.
        </h1>

        {/* Subtitle */}
        <p
          ref={subRef}
          className="text-body max-w-[600px] mb-12 opacity-0"
        >
          We create structures that stand the test of time. From land grading to luxury
          finishes — {BRAND.experience} years of building everything from the ground up
          across {BRAND.area}.
        </p>

        {/* Scroll prompt */}
        <div className="scroll-indicator mt-auto">
          Scroll to discover
        </div>
      </div>
    </section>
  );
}
