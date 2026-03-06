'use client';

import { useRef, useEffect } from 'react';
import Link from 'next/link';
import { gsap, ScrollTrigger, prefersReducedMotion } from '@/lib/gsap-config';

interface SlideSectionProps {
  index: string;
  label: string;
  headline: string;
  body: string;
  cta: { text: string; href: string };
  isEven: boolean;
}

export default function SlideSection({
  index,
  label,
  headline,
  body,
  cta,
  isEven,
}: SlideSectionProps) {
  const sectionRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const headlineRevealRef = useRef<HTMLHeadingElement>(null);
  const bodyRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);
  const counterRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (prefersReducedMotion() || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      // ---- PHASE 1: Initial headline reveal on scroll enter ----
      const revealTl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 80%',
          end: 'top 30%',
          scrub: 1,
        },
      });

      revealTl
        .fromTo(
          lineRef.current,
          { scaleX: 0 },
          { scaleX: 1, duration: 0.5 }
        )
        .fromTo(
          counterRef.current,
          { opacity: 0, x: -20 },
          { opacity: 1, x: 0, duration: 0.3 },
          0.1
        )
        .fromTo(
          labelRef.current,
          { opacity: 0, x: -30 },
          { opacity: 1, x: 0, duration: 0.4 },
          0.15
        )
        .fromTo(
          headlineRef.current,
          { opacity: 0, y: 60 },
          { opacity: 1, y: 0, duration: 0.6 },
          0.2
        );

      // ---- PHASE 2: Body + CTA reveal as section enters center ----
      const contentTl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 50%',
          end: 'top 10%',
          scrub: 1,
        },
      });

      contentTl
        .fromTo(
          headlineRevealRef.current,
          { opacity: 0, y: 40 },
          { opacity: 1, y: 0, duration: 0.5 }
        )
        .fromTo(
          bodyRef.current,
          { opacity: 0, y: 30 },
          { opacity: 1, y: 0, duration: 0.5 },
          0.1
        )
        .fromTo(
          ctaRef.current,
          { opacity: 0, y: 20 },
          { opacity: 1, y: 0, duration: 0.4 },
          0.2
        );

      // ---- Parallax on the background ----
      gsap.fromTo(
        sectionRef.current,
        { backgroundPositionY: '0%' },
        {
          backgroundPositionY: '30%',
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="section-panel section-panel--dark relative"
      style={{ minHeight: '100vh' }}
    >
      {/* Alternating background tone */}
      <div
        className={`absolute inset-0 z-0 ${
          isEven
            ? 'bg-gradient-to-br from-dark via-black/90 to-dark-gray/30'
            : 'bg-gradient-to-bl from-dark-gray/20 via-dark to-black'
        }`}
      />

      {/* Blueprint grid */}
      <div
        className="absolute inset-0 z-[1] opacity-[0.02]"
        style={{
          backgroundImage:
            'linear-gradient(rgba(201,168,76,0.4) 1px, transparent 1px), linear-gradient(90deg, rgba(201,168,76,0.4) 1px, transparent 1px)',
          backgroundSize: '80px 80px',
        }}
      />

      <div className="section-content relative z-10 flex flex-col justify-center min-h-screen py-32">
        <div className={`flex flex-col ${isEven ? 'items-start' : 'md:items-end md:text-right'}`}>
          {/* Counter + Label row */}
          <div className="flex items-center gap-4 mb-4">
            <div ref={counterRef} className="slide-counter opacity-0">
              {index}
            </div>
            <div
              ref={lineRef}
              className="gold-line w-12"
              style={{ transform: 'scaleX(0)' }}
            />
          </div>

          {/* Section label */}
          <div ref={labelRef} className="text-label mb-6 opacity-0">
            {label}
          </div>

          {/* Headline — compact version (visible first) */}
          <h2
            ref={headlineRef}
            className="heading-slide max-w-[700px] mb-6 opacity-0"
          >
            {headline}
          </h2>

          {/* Headline — full reveal duplicate for Maman double-headline effect */}
          <h3
            ref={headlineRevealRef}
            className="heading-section max-w-[800px] mb-8 opacity-0"
          >
            {headline}
          </h3>

          {/* Body text */}
          <p
            ref={bodyRef}
            className="text-body max-w-[600px] mb-10 opacity-0"
          >
            {body}
          </p>

          {/* CTA */}
          <div ref={ctaRef} className="opacity-0">
            <Link href={cta.href} className="btn-outline">
              {cta.text}
              <svg
                width="20"
                height="20"
                viewBox="0 0 20 20"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="transition-transform group-hover:translate-x-1"
              >
                <path
                  d="M4 10H16M16 10L11 5M16 10L11 15"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
