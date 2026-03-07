'use client';

import { useRef, useState, useCallback, useEffect } from 'react';
import { gsap } from 'gsap';
import { SplitText } from 'gsap/SplitText';
import { BRAND, COLORS } from '@/lib/constants';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(SplitText);
}

interface Slide {
  order: number;
  label: string;
  headline: string;
  body: string;
  ctaText: string | null;
  ctaLink: string | null;
  videoUrl: string | null;
  posterUrl: string | null;
}

type Mode = 'intro' | 'residential' | 'commercial';

const MENU_LINKS = [
  { label: 'Home',        href: '/' },
  { label: 'Residential', href: '/residential' },
  { label: 'Commercial',  href: '/commercial' },
  { label: 'Our Process', href: '/process' },
  { label: 'Projects',    href: '/projects' },
  { label: 'About',       href: '/about' },
];

function HamburgerIcon({ open }: { open: boolean }) {
  return (
    <div style={{ width: '22px', height: '16px', position: 'relative', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
      <span style={{ display: 'block', height: '1.5px', background: '#fff', transformOrigin: 'left center', transform: open ? 'rotate(42deg) translateY(-1px)' : 'none', transition: 'transform 0.35s cubic-bezier(0.16,1,0.3,1)', width: '22px' }} />
      <span style={{ display: 'block', height: '1.5px', background: '#fff', opacity: open ? 0 : 0.7, transform: open ? 'translateX(6px)' : 'none', transition: 'opacity 0.2s, transform 0.35s cubic-bezier(0.16,1,0.3,1)', width: '22px' }} />
      <span style={{ display: 'block', height: '1.5px', background: '#fff', transformOrigin: 'left center', transform: open ? 'rotate(-42deg) translateY(1px)' : 'none', transition: 'transform 0.35s cubic-bezier(0.16,1,0.3,1)', width: open ? '22px' : '14px' }} />
    </div>
  );
}

function MenuOverlay({ open, onClose }: { open: boolean; onClose: () => void }) {
  const overlayRef = useRef<HTMLDivElement>(null);
  const linksRef   = useRef<HTMLDivElement>(null);
  const footerRef  = useRef<HTMLDivElement>(null);
  const didMount   = useRef(false);
  const splitRef   = useRef<InstanceType<typeof SplitText> | null>(null);

  useEffect(() => {
    if (!overlayRef.current || !linksRef.current || !footerRef.current) return;

    const linkEls  = linksRef.current.querySelectorAll<HTMLElement>('.menu-link');
    const divider  = overlayRef.current.querySelector('.menu-divider');
    const footerEl = footerRef.current;

    // First mount — park overlay off-screen, touch nothing else
    if (!didMount.current) {
      gsap.set(overlayRef.current, { xPercent: -100, visibility: 'visible' });
      gsap.set(divider,  { scaleX: 0, opacity: 0 });
      gsap.set(footerEl, { y: 16, opacity: 0 });
      didMount.current = true;
      return;
    }

    if (open) {
      // Revert previous split, then clear only GSAP-animated props (not font-size/color)
      if (splitRef.current) {
        splitRef.current.revert();
        splitRef.current = null;
      }
      gsap.set(linkEls, { clearProps: 'opacity,transform' });

      // Split all link labels into chars
      const split = SplitText.create(Array.from(linkEls), {
        type: 'chars,words',
        wordsClass: 'split-word',
        charsClass: 'split-char',
      });
      splitRef.current = split;

      // Set chars to initial hidden state — NOT the parent linkEls
      gsap.set(split.chars, { opacity: 0, y: 12, rotateX: 40 });

      const tl = gsap.timeline();
      tl.to(overlayRef.current, { xPercent: 0, duration: 0.55, ease: 'expo.out' });
      tl.to(divider, { scaleX: 1, opacity: 1, duration: 0.45, ease: 'expo.out' }, 0.2);
      tl.to(split.chars, {
        opacity: 1,
        y: 0,
        rotateX: 0,
        duration: 0.6,
        stagger: { from: 'random', each: 0.018 },
        ease: 'power2.out',
        transformOrigin: '50% 50% -10px',
      }, 0.35);
      tl.to(footerEl, { y: 0, opacity: 1, duration: 0.4, ease: 'power2.out' }, 0.5);

    } else {
      const tl = gsap.timeline({
        onComplete: () => {
          if (splitRef.current) {
            splitRef.current.revert();
            splitRef.current = null;
          }
          // Only clear GSAP-animated props — don't nuke font-size/color from inline styles
          gsap.set(linkEls, { clearProps: 'opacity,transform' });
        },
      });

      const targets = splitRef.current ? splitRef.current.chars : Array.from(linkEls);
      tl.to(targets,  { opacity: 0, duration: 0.18, ease: 'power1.in' });
      tl.to(footerEl, { y: 10, opacity: 0, duration: 0.18, ease: 'power2.in' }, 0);
      tl.to(overlayRef.current, { xPercent: -100, duration: 0.45, ease: 'expo.in' }, 0.12);
      tl.set(divider,  { scaleX: 0, opacity: 0 });
      tl.set(footerEl, { y: 16, opacity: 0 });
    }
  }, [open]);

  return (
    <div ref={overlayRef} style={{
      position: 'fixed', inset: 0, zIndex: 100,
      display: 'flex', flexDirection: 'column',
      visibility: 'hidden',
      background: `linear-gradient(170deg,rgba(92,26,0,0.98) 0%,rgba(140,50,10,0.97) 10%,rgba(200,90,20,0.95) 22%,rgba(236,133,40,0.91) 34%,rgba(255,160,60,0.84) 44%,rgba(210,130,50,0.78) 52%,rgba(100,70,50,0.80) 58%,rgba(40,50,85,0.88) 65%,rgba(27,42,74,0.93) 73%,rgba(15,26,48,0.97) 83%,rgba(8,14,28,1.00) 100%)`,
      backdropFilter: 'blur(28px) saturate(1.5)',
      WebkitBackdropFilter: 'blur(28px) saturate(1.5)',
      willChange: 'transform',
    }}>
      {/* Candy-paint shine */}
      <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', top: '-30%', left: '-60%', width: '220%', height: '90%', background: `linear-gradient(135deg,transparent 0%,transparent 30%,rgba(255,200,100,0.07) 38%,rgba(255,170,60,0.11) 46%,rgba(255,210,130,0.07) 54%,transparent 62%)`, animation: 'candyShine 8s ease-in-out infinite', pointerEvents: 'none' }} />
        <div style={{ position: 'absolute', inset: 0, opacity: 0.02, backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.75' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`, backgroundRepeat: 'repeat', backgroundSize: '120px 120px' }} />
      </div>

      {/* Top bar */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '18px 20px 0', position: 'relative', zIndex: 10 }}>
        <span style={{ fontFamily: 'var(--font-heading)', fontSize: '20px', fontWeight: 700, color: '#fff' }}>
          RO<span style={{ color: COLORS.orange }}>U</span>
        </span>
        <button onClick={onClose} aria-label="Close menu" style={{ background: 'none', border: 'none', cursor: 'pointer', padding: '4px' }}>
          <HamburgerIcon open={true} />
        </button>
      </div>

      {/* Divider */}
      <div className="menu-divider" style={{ height: '1px', margin: '16px 20px 0', background: 'linear-gradient(90deg,rgba(255,160,60,0.5) 0%,rgba(255,180,80,0.25) 50%,transparent 100%)', transformOrigin: 'left center', position: 'relative', zIndex: 10 }} />

      {/* Nav links */}
      <div ref={linksRef} style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', padding: '0 24px', gap: '2px', position: 'relative', zIndex: 10, overflow: 'hidden' }}>
        {MENU_LINKS.map((link, i) => (
          <a
            key={link.href}
            href={link.href}
            className="menu-link"
            onClick={onClose}
            data-idx={String(i)}
            style={{
              display: 'block',
              fontFamily: 'var(--font-heading)',
              fontSize: 'clamp(2rem, 9vw, 3rem)',
              fontWeight: 700,
              lineHeight: 1.1,
              letterSpacing: '-0.01em',
              textTransform: 'uppercase',
              textDecoration: 'none',
              textAlign: 'center',
              color: i < 2 ? 'rgba(255,235,210,0.95)' : i < 4 ? 'rgba(255,255,255,0.88)' : 'rgba(200,220,255,0.78)',
              padding: '7px 0',
              transition: 'color 0.18s ease, letter-spacing 0.18s ease',
            }}
            onMouseEnter={e => {
              (e.currentTarget as HTMLAnchorElement).style.color = '#FFAB42';
              (e.currentTarget as HTMLAnchorElement).style.letterSpacing = '0.02em';
            }}
            onMouseLeave={e => {
              const idx = parseInt((e.currentTarget as HTMLAnchorElement).dataset.idx ?? '0');
              (e.currentTarget as HTMLAnchorElement).style.color = idx < 2 ? 'rgba(255,235,210,0.95)' : idx < 4 ? 'rgba(255,255,255,0.88)' : 'rgba(200,220,255,0.78)';
              (e.currentTarget as HTMLAnchorElement).style.letterSpacing = '-0.01em';
            }}
          >
            {link.label}
          </a>
        ))}
      </div>

      {/* Footer */}
      <div ref={footerRef} style={{ borderTop: '1px solid rgba(255,160,60,0.12)', padding: '16px 24px 28px', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', position: 'relative', zIndex: 10 }}>
        <div>
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: '8px', letterSpacing: '0.15em', textTransform: 'uppercase', color: 'rgba(255,160,60,0.55)', marginBottom: '4px' }}>Get in touch</div>
          <a href={`tel:${BRAND.phone}`} style={{ fontFamily: 'var(--font-body)', fontSize: '13px', color: 'rgba(255,255,255,0.65)', textDecoration: 'none' }}>{BRAND.phone}</a>
        </div>
        <div style={{ textAlign: 'right' }}>
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: '8px', letterSpacing: '0.15em', textTransform: 'uppercase', color: 'rgba(180,210,255,0.35)', marginBottom: '4px' }}>{BRAND.area}</div>
          <a href="/contact" onClick={onClose} style={{ fontFamily: 'var(--font-heading)', fontSize: '11px', fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase', color: COLORS.orange, textDecoration: 'none', borderBottom: '1px solid rgba(212,119,44,0.35)', paddingBottom: '2px' }}>Contact Us →</a>
        </div>
      </div>
    </div>
  );
}

export default function HomeClient({ intro, residential, commercial }: { intro: Slide; residential: Slide[]; commercial: Slide[] }) {
  const [mode, setMode] = useState<Mode>('intro');
  const [current, setCurrent] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const panelRef       = useRef<HTMLDivElement>(null);
  const videoAreaRef   = useRef<HTMLDivElement>(null);
  const candyBarRef    = useRef<HTMLDivElement>(null);
  const btnResRef      = useRef<HTMLButtonElement>(null);
  const btnComRef      = useRef<HTMLButtonElement>(null);
  const flashRef       = useRef<HTMLDivElement>(null);

  const slides = mode === 'residential' ? residential : mode === 'commercial' ? commercial : [];
  const slide  = mode === 'intro' ? intro : slides[current];
  const total  = slides.length;

  // Elegant enter transition
  const enterSlideshow = useCallback((m: 'residential' | 'commercial') => {
    if (isAnimating) return;
    setIsAnimating(true);
    const tl = gsap.timeline({ onComplete: () => setIsAnimating(false) });
    // Buttons split apart — left button goes left, right button goes right
    tl.to(btnResRef.current, { x: '-140%', opacity: 0, duration: 0.45, ease: 'expo.in' }, 0);
    tl.to(btnComRef.current, { x: '140%', opacity: 0, duration: 0.45, ease: 'expo.in' }, 0);
    tl.to(candyBarRef.current, { x: '-105%', duration: 0.6, ease: 'power3.inOut' }, 0.15);
    tl.to(videoAreaRef.current, { opacity: 0.2, scale: 1.03, duration: 0.5, ease: 'power2.inOut' }, 0.2);
    tl.call(() => { setMode(m); setCurrent(0); }, [], 0.55);
    tl.to(videoAreaRef.current, { opacity: 1, scale: 1, duration: 0.8, ease: 'power2.out' }, 0.6);
    tl.set(candyBarRef.current, { x: '102%' }, 0.6);
    tl.to(candyBarRef.current, { x: '0%', duration: 0.75, ease: 'power3.out' }, 0.65);
    tl.set([btnResRef.current, btnComRef.current], { x: 0, y: 6, opacity: 0 }, 0.65);
    tl.to([btnResRef.current, btnComRef.current], {
      opacity: 1, y: 0, duration: 0.45, ease: 'power2.out', stagger: 0.06,
    }, 0.9);
  }, [isAnimating]);

  // Generic fade for prev/next/back
  const animateTransition = useCallback((callback: () => void) => {
    if (isAnimating) return;
    setIsAnimating(true);
    const tl = gsap.timeline({ onComplete: () => setIsAnimating(false) });
    tl.to(panelRef.current, { opacity: 0, duration: 0.35, ease: 'power2.in' });
    tl.call(callback);
    tl.fromTo(panelRef.current, { opacity: 0 }, { opacity: 1, duration: 0.45, ease: 'power2.out' });
  }, [isAnimating]);

  const goNext = useCallback(() => {
    if (current >= total - 1) return;
    animateTransition(() => setCurrent((c) => c + 1));
  }, [current, total, animateTransition]);

  const goPrev = useCallback(() => {
    if (current <= 0) { animateTransition(() => { setMode('intro'); setCurrent(0); }); return; }
    animateTransition(() => setCurrent((c) => c - 1));
  }, [current, animateTransition]);

  const goBackToIntro = useCallback(() => {
    animateTransition(() => { setMode('intro'); setCurrent(0); });
  }, [animateTransition]);

  if (!slide) return null;

  return (
    <>
      <MenuOverlay open={menuOpen} onClose={() => setMenuOpen(false)} />
      <div style={{ position: 'fixed', inset: 0, width: '100vw', height: '100dvh', background: COLORS.navyDark, overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
        <div ref={panelRef} style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column' }}>

          {/* VIDEO */}
          <div ref={videoAreaRef} style={{ flex: 1, background: COLORS.navy, overflow: 'hidden', position: 'relative' }}>
            {slide.videoUrl ? (
              <video key={slide.videoUrl} autoPlay muted loop playsInline poster={slide.posterUrl || undefined} style={{ width: '100%', height: '100%', objectFit: 'cover' }}>
                <source src={slide.videoUrl} type="video/mp4" />
              </video>
            ) : (
              <div style={{ width: '100%', height: '100%', background: `linear-gradient(180deg,${COLORS.navyDark} 0%,${COLORS.navy} 40%,${COLORS.navyLight} 100%)` }} />
            )}
            <div style={{ position: 'absolute', top: 0, left: 0, right: 0, display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '16px 20px', zIndex: 10 }}>
              <button onClick={mode !== 'intro' ? goBackToIntro : undefined} style={{ background: 'none', border: 'none', cursor: mode !== 'intro' ? 'pointer' : 'default', padding: 0 }}>
                <span style={{ fontFamily: 'var(--font-heading)', fontSize: '20px', fontWeight: 700, color: '#fff' }}>RO<span style={{ color: COLORS.orange }}>U</span></span>
              </button>
              <button onClick={() => setMenuOpen(true)} aria-label="Open menu" style={{ background: 'none', border: 'none', cursor: 'pointer', padding: '4px' }}>
                <HamburgerIcon open={false} />
              </button>
            </div>
            <div ref={flashRef} style={{ position: 'absolute', inset: 0, background: '#fff', zIndex: 20, display: 'none', pointerEvents: 'none' }} />
            {mode !== 'intro' && <div style={{ position: 'absolute', bottom: '10px', left: '20px', fontFamily: 'var(--font-mono)', fontSize: '10px', color: 'rgba(255,255,255,0.25)', letterSpacing: '0.1em' }}>{String(current + 1).padStart(2, '0')}/{String(total).padStart(2, '0')}</div>}
            <div style={{ position: 'absolute', bottom: '10px', right: '20px', fontFamily: 'var(--font-mono)', fontSize: '8px', color: 'rgba(255,255,255,0.2)', letterSpacing: '0.15em', textTransform: 'uppercase' }}>{mode === 'intro' ? 'Choose your path' : mode}</div>
          </div>

          {/* KANDY TANGERINE BLOCK */}
          <div ref={candyBarRef} style={{ background: `linear-gradient(140deg,#5C1A00 0%,#7C2D0E 6%,#9E4215 14%,#BE5A1A 22%,#D97020 32%,#EC8528 42%,#F99A35 50%,#FFAB42 56%,#FFB84D 60%,#FFAB42 64%,#F99A35 68%,#EC8528 75%,#D97020 82%,#BE5A1A 88%,#9E4215 93%,#7C2D0E 97%,#5C1A00 100%)`, borderTop: '1px solid rgba(255,180,80,0.5)', borderBottom: '1px solid rgba(92,26,0,0.6)', padding: '14px 20px 12px 20px', flexShrink: 0, position: 'relative', overflow: 'hidden', boxShadow: 'inset 0 2px 1px rgba(255,220,160,0.25),inset 0 -4px 12px rgba(0,0,0,0.3),0 -1px 3px rgba(255,170,66,0.15)' }}>
            <div style={{ position: 'absolute', top: '-50%', left: '-100%', width: '300%', height: '200%', pointerEvents: 'none', background: `linear-gradient(135deg,transparent 0%,transparent 28%,rgba(255,220,150,0.25) 34%,rgba(255,190,80,0.45) 42%,rgba(255,230,170,0.3) 50%,rgba(255,200,100,0.15) 56%,transparent 62%,transparent 100%)`, animation: 'candyShine 6s ease-in-out infinite' }} />
            <div style={{ position: 'absolute', top: '-50%', left: '-100%', width: '300%', height: '200%', pointerEvents: 'none', background: `linear-gradient(155deg,transparent 0%,transparent 32%,rgba(255,180,60,0.20) 38%,rgba(255,210,120,0.35) 45%,rgba(255,190,80,0.18) 52%,transparent 58%,transparent 100%)`, animation: 'candyShine2 10s ease-in-out infinite' }} />
            <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none', background: `radial-gradient(ellipse 90% 70% at 50% 50%,rgba(255,200,100,0.2) 0%,rgba(255,180,60,0.08) 40%,transparent 65%)`, animation: 'candyPulse 5s ease-in-out infinite' }} />
            <div style={{ position: 'absolute', top: '-50%', left: '-100%', width: '300%', height: '200%', pointerEvents: 'none', background: `linear-gradient(140deg,transparent 0%,transparent 40%,rgba(255,240,200,0.18) 45%,rgba(255,220,160,0.30) 48%,rgba(255,240,200,0.18) 51%,transparent 56%,transparent 100%)`, animation: 'candyShine3 4s ease-in-out infinite' }} />
            <div style={{ position: 'absolute', inset: 0, opacity: 0.03, pointerEvents: 'none', backgroundImage: `repeating-linear-gradient(90deg,transparent,transparent 1px,rgba(255,255,255,0.8) 1px,rgba(255,255,255,0.8) 2px)`, backgroundSize: '3px 100%' }} />
            <div style={{ position: 'relative', zIndex: 1 }}>
              {slide.label && <span style={{ display: 'block', fontFamily: 'var(--font-mono)', fontSize: '9px', fontWeight: 500, letterSpacing: '0.15em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.6)', marginBottom: '6px' }}>{slide.label}</span>}
              {slide.headline && <h1 style={{ fontFamily: 'var(--font-heading)', fontSize: 'clamp(1rem,4.2vw,1.35rem)', fontWeight: 600, lineHeight: 1.25, color: '#fff', marginBottom: '6px', textShadow: '0 1px 3px rgba(0,0,0,0.2)' }}>{slide.headline}</h1>}
              {slide.body && <p style={{ fontFamily: 'var(--font-body)', fontSize: 'clamp(0.75rem,2.8vw,0.85rem)', lineHeight: 1.6, color: 'rgba(255,255,255,0.8)' }}>{slide.body}</p>}
              {slide.ctaText && slide.ctaLink && <a href={slide.ctaLink} style={{ display: 'inline-block', fontFamily: 'var(--font-heading)', fontSize: '10px', fontWeight: 600, letterSpacing: '0.12em', textTransform: 'uppercase', color: '#fff', textDecoration: 'none', borderBottom: '1px solid rgba(255,255,255,0.5)', paddingBottom: '2px', marginTop: '8px' }}>{slide.ctaText}</a>}
            </div>
          </div>

          {/* BOTTOM STRIP */}
          <div style={{ flexShrink: 0, background: COLORS.navyDark, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            {mode === 'intro' && (
              <div style={{ display: 'flex', gap: '12px', padding: '14px 20px', width: '100%' }}>
                <button ref={btnResRef} onClick={() => enterSlideshow('residential')} style={{ flex: 1, padding: '14px 8px', background: COLORS.orange, border: 'none', borderRadius: '4px', cursor: 'pointer', fontFamily: 'var(--font-heading)', fontSize: '13px', fontWeight: 600, letterSpacing: '0.08em', textTransform: 'uppercase', color: '#fff' }}>Residential</button>
                <button ref={btnComRef} onClick={() => enterSlideshow('commercial')} style={{ flex: 1, padding: '14px 8px', background: 'transparent', border: `2px solid ${COLORS.orange}`, borderRadius: '4px', cursor: 'pointer', fontFamily: 'var(--font-heading)', fontSize: '13px', fontWeight: 600, letterSpacing: '0.08em', textTransform: 'uppercase', color: COLORS.orange }}>Commercial</button>
              </div>
            )}
            {mode !== 'intro' && (
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', width: '100%', padding: '10px 20px' }}>
                <button onClick={goPrev} style={{ background: 'none', border: 'none', cursor: 'pointer', padding: '8px' }} aria-label="Previous">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none"><path d="M15 6L9 12L15 18" stroke="rgba(255,255,255,0.4)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
                </button>
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: '9px', color: 'rgba(255,255,255,0.3)', letterSpacing: '0.1em', textTransform: 'uppercase' }}>{mode}</span>
                <button onClick={current < total - 1 ? goNext : undefined} style={{ background: 'none', border: 'none', cursor: current < total - 1 ? 'pointer' : 'default', padding: '8px', opacity: current < total - 1 ? 1 : 0.2 }} aria-label="Next">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none"><path d="M9 6L15 12L9 18" stroke={COLORS.orange} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
                </button>
              </div>
            )}
          </div>

        </div>
      </div>
    </>
  );
}
