import re

src = open('src/components/HomeClient.tsx', 'r', encoding='utf-8').read()

OLD = """export default function HomeClient({ intro, residential, commercial }: { intro: Slide; residential: Slide[]; commercial: Slide[] }) {
  const [mode, setMode] = useState<Mode>('intro');
  const [current, setCurrent] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);

  const slides = mode === 'residential' ? residential : mode === 'commercial' ? commercial : [];
  const slide  = mode === 'intro' ? intro : slides[current];
  const total  = slides.length;

  const animateTransition = useCallback((callback: () => void) => {
    if (isAnimating) return;
    setIsAnimating(true);
    const tl = gsap.timeline({ onComplete: () => setIsAnimating(false) });
    tl.to(panelRef.current, { opacity: 0, duration: 0.4, ease: 'power2.in' });
    tl.call(callback);
    tl.fromTo(panelRef.current, { opacity: 0 }, { opacity: 1, duration: 0.5, ease: 'power2.out' });
  }, [isAnimating]);

  const enterSlideshow = useCallback((m: 'residential' | 'commercial') => {
    animateTransition(() => { setMode(m); setCurrent(0); });
  }, [animateTransition]);"""

NEW = """export default function HomeClient({ intro, residential, commercial }: { intro: Slide; residential: Slide[]; commercial: Slide[] }) {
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

  // Punchy enter transition
  const enterSlideshow = useCallback((m: 'residential' | 'commercial') => {
    if (isAnimating) return;
    setIsAnimating(true);
    const tl = gsap.timeline({ onComplete: () => setIsAnimating(false) });
    tl.to(btnResRef.current, { x: '-130%', opacity: 0, duration: 0.3, ease: 'expo.in' }, 0);
    tl.to(btnComRef.current, { x: '130%',  opacity: 0, duration: 0.3, ease: 'expo.in' }, 0);
    tl.to(candyBarRef.current, { x: '-105%', duration: 0.35, ease: 'expo.in' }, 0.04);
    tl.set(flashRef.current, { opacity: 0, display: 'block' }, 0.18);
    tl.to(flashRef.current,  { opacity: 1, duration: 0.06, ease: 'none' }, 0.18);
    tl.to(videoAreaRef.current, { scale: 1.05, duration: 0.1, ease: 'power3.out' }, 0.18);
    tl.call(() => { setMode(m); setCurrent(0); }, [], 0.25);
    tl.to(flashRef.current,     { opacity: 0, duration: 0.3, ease: 'power2.out' }, 0.28);
    tl.set(flashRef.current,    { display: 'none' }, 0.6);
    tl.to(videoAreaRef.current, { scale: 1,    duration: 0.5, ease: 'expo.out' }, 0.28);
    tl.set(candyBarRef.current,  { x: '105%' }, 0.28);
    tl.to(candyBarRef.current,   { x: '0%',   duration: 0.55, ease: 'expo.out' }, 0.32);
    tl.set(btnResRef.current,    { x: 0, opacity: 1 }, 0.28);
    tl.set(btnComRef.current,    { x: 0, opacity: 1 }, 0.28);
  }, [isAnimating]);

  // Generic fade for prev/next/back
  const animateTransition = useCallback((callback: () => void) => {
    if (isAnimating) return;
    setIsAnimating(true);
    const tl = gsap.timeline({ onComplete: () => setIsAnimating(false) });
    tl.to(panelRef.current, { opacity: 0, duration: 0.35, ease: 'power2.in' });
    tl.call(callback);
    tl.fromTo(panelRef.current, { opacity: 0 }, { opacity: 1, duration: 0.45, ease: 'power2.out' });
  }, [isAnimating]);"""

if OLD not in src:
    print('NOT FOUND')
    exit(1)

open('src/components/HomeClient.tsx', 'w', encoding='utf-8').write(src.replace(OLD, NEW, 1))
print('OK')

old = (
    '      // Revert previous split so DOM is clean plain text\n'
    '      if (splitRef.current) {\n'
    '        splitRef.current.revert();\n'
    '        splitRef.current = null;\n'
    '      }\n'
    '\n'
    '      // Split all link labels into chars'
)

new = (
    '      // Revert previous split and clear any leftover GSAP inline styles\n'
    '      if (splitRef.current) {\n'
    '        splitRef.current.revert();\n'
    '        splitRef.current = null;\n'
    '      }\n'
    "      gsap.set(linkEls, { clearProps: 'all' });\n"
    '\n'
    '      // Split all link labels into chars'
)

if old not in src:
    print('NOT FOUND')
    exit(1)

with open('src/components/HomeClient.tsx', 'w', encoding='utf-8') as f:
    f.write(src.replace(old, new, 1))

print('OK')
