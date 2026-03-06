src = open('src/components/HomeClient.tsx', 'r', encoding='utf-8').read()

OLD = "  // Punchy enter transition"
NEW = "  // Elegant enter transition"
# We will do the full block replacement below

OLD_BLOCK = '''  // Punchy enter transition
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
  }, [isAnimating]);'''

NEW_BLOCK = '''  // Elegant enter transition
  const enterSlideshow = useCallback((m: 'residential' | 'commercial') => {
    if (isAnimating) return;
    setIsAnimating(true);
    const tl = gsap.timeline({ onComplete: () => setIsAnimating(false) });
    tl.to([btnResRef.current, btnComRef.current], {
      opacity: 0, y: 8, duration: 0.4, ease: 'power2.in', stagger: 0.06,
    }, 0);
    tl.to(candyBarRef.current, { x: '-102%', duration: 0.65, ease: 'power3.inOut' }, 0.1);
    tl.to(videoAreaRef.current, { opacity: 0.25, scale: 1.02, duration: 0.55, ease: 'power2.inOut' }, 0.15);
    tl.call(() => { setMode(m); setCurrent(0); }, [], 0.55);
    tl.to(videoAreaRef.current, { opacity: 1, scale: 1, duration: 0.8, ease: 'power2.out' }, 0.6);
    tl.set(candyBarRef.current, { x: '102%' }, 0.6);
    tl.to(candyBarRef.current, { x: '0%', duration: 0.75, ease: 'power3.out' }, 0.65);
    tl.set([btnResRef.current, btnComRef.current], { y: 8, opacity: 0 }, 0.6);
    tl.to([btnResRef.current, btnComRef.current], {
      opacity: 1, y: 0, duration: 0.5, ease: 'power2.out', stagger: 0.08,
    }, 0.85);
  }, [isAnimating]);'''

if OLD_BLOCK not in src:
    print('NOT FOUND')
    exit(1)

open('src/components/HomeClient.tsx', 'w', encoding='utf-8').write(src.replace(OLD_BLOCK, NEW_BLOCK, 1))
print('OK')
