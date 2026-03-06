// ============================================
// GSAP CONFIG — Register plugins once
// ============================================

import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';

// Register all GSAP plugins
if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger, SplitText);
}

// Default GSAP settings
gsap.defaults({
  ease: 'power3.out',
  duration: 0.8,
});

// Check reduced motion preference
export const prefersReducedMotion = (): boolean => {
  if (typeof window === 'undefined') return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
};

// Standard eases used across the site
export const EASES = {
  smooth: 'power2.out',
  snappy: 'power3.out',
  expo: 'expo.out',
  inOutExpo: 'expo.inOut',
  bounce: 'back.out(1.7)',
  elastic: 'elastic.out(1, 0.5)',
} as const;

export { gsap, ScrollTrigger, SplitText };
