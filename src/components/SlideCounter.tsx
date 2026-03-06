'use client';

import { useRef, useEffect, useState } from 'react';
import { gsap, ScrollTrigger } from '@/lib/gsap-config';
import { SLIDES } from '@/lib/constants';

export default function SlideCounter() {
  const [current, setCurrent] = useState('0');
  const counterRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Create a ScrollTrigger for each slide section
    const sections = document.querySelectorAll('.section-panel');

    sections.forEach((section, i) => {
      ScrollTrigger.create({
        trigger: section,
        start: 'top center',
        end: 'bottom center',
        onEnter: () => setCurrent(String(i)),
        onEnterBack: () => setCurrent(String(i)),
      });
    });

    return () => ScrollTrigger.getAll().forEach((t) => t.kill());
  }, []);

  const total = SLIDES.length + 1; // +1 for hero
  const displayIndex = Math.min(Number(current), total - 1);

  return (
    <div
      ref={counterRef}
      className="fixed left-6 bottom-8 z-40 hidden md:flex flex-col items-center gap-3"
    >
      {/* Progress bar */}
      <div className="w-0.5 h-16 bg-white/10 rounded-full overflow-hidden">
        <div
          className="w-full bg-gold rounded-full transition-all duration-500"
          style={{ height: `${((displayIndex + 1) / total) * 100}%` }}
        />
      </div>

      {/* Counter text */}
      <span className="slide-counter text-xs">
        {String(displayIndex).padStart(2, '0')}
      </span>
    </div>
  );
}
