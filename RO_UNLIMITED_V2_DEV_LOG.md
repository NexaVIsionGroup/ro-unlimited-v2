# RO Unlimited v2 â€” Development Log
> Last updated: 2026-03-06

---

## Project Overview
- **Site:** RO Unlimited (Contractor & Developer, Upstate SC)
- **Repo:** `C:\websites\rounlimited-v2\git\` â†’ GitHub: `NexaVIsionGroup/ro-unlimited-v2`
- **Stack:** Next.js 16 + React 19 + GSAP 3.12 (SplitText) + Sanity CMS + TypeScript
- **Live URL:** `rounlimited-v2.nexavisiongroup.com` (subdomain of NexaVision, pending DNS propagation)
- **Vercel project:** `ro-unlimited-v2` (`prj_c3cDJPe6PgPdi7tjA0mtHdI96mQG`)
- **Dev server:** `localhost:3100`

---

## Session 1 â€” 2026-03-05 (Morning)
**Transcript:** `2026-03-05-06-44-27-ro-unlimited-v2-menu-implementation.txt`

### What was built
- Full Next.js 16 app scaffold with Sanity CMS integration
- Core layout: fixed full-screen panel with video area, candy bar (orange gradient block), and bottom strip
- `HomeClient.tsx` â€” main client component with state machine: `intro â†’ residential | commercial` modes
- Slideshow navigation (prev/next/back) with fade transition via `animateTransition()`
- **Hamburger menu** (`MenuOverlay` component) â€” slides in from the left
- Menu styled with orangeâ†’navy gradient, candy paint shine effects
- GSAP registered in `src/lib/gsap-config.ts`
- Menu rewritten to **slide from left** (not top), text centered

### SplitText implementation (first pass)
- Added `SplitText` import and plugin registration to `gsap-config.ts`
- `MenuOverlay` useEffect: on open, split `.menu-link` labels into chars, animate from `opacity:0, y:12, rotateX:40` â†’ `opacity:1, y:0, rotateX:0` with random stagger
- On close: fade chars out, revert split, clear GSAP props

---

## Session 2 â€” 2026-03-05 (Late Morning)
**Transcript:** `2026-03-05-06-58-36-menu-slide-left-splittext-review.txt`

### Changes
- Reviewed GSAP SplitText example code patterns
- Confirmed need to use `SplitText.create()` API (GSAP 3.12 style)
- Reviewed React `useEffect` patterns for GSAP with cleanup
- Set up `splitRef` to hold split instance across open/close cycles

---

## Session 3 â€” 2026-03-05 (Afternoon)
**Transcript:** `2026-03-05-13-37-11-splittext-menu-debug-opacity-fix.txt`

### Bug: Menu text not appearing
**Symptom:** Menu slides in but link text never visible.

**Root cause:** `gsap.set(linkEls, { opacity: 0 })` was being called on parent `<a>` elements. When SplitText wraps text in `<span>` chars, those chars inherit `opacity: 0` from the parent â€” animating chars to `opacity: 1` has no effect because the parent blocks them.

**Secondary issue:** Using `gsap.from()` after `gsap.set({ opacity: 0 })` creates a 0â†’0 animation.

### Fix iterations
1. Changed `tl.from()` â†’ `tl.to()` with explicit `opacity: 1` â€” didn't solve parent inheritance
2. Removed `gsap.set(linkEls, { opacity: 0 })` from mount â€” only hide overlay, not links
3. Changed close cleanup from `clearProps: 'all'` â†’ `clearProps: 'opacity,transform'` â€” don't nuke inline font-size/color

### Final working pattern
```js
// Mount: DON'T touch linkEls at all
gsap.set(overlayRef.current, { xPercent: -100, visibility: 'visible' });

// Open: clear only GSAP props, then split fresh
gsap.set(linkEls, { clearProps: 'opacity,transform' });
const split = SplitText.create(Array.from(linkEls), { type: 'chars,words' });
gsap.set(split.chars, { opacity: 0, y: 12, rotateX: 40 }); // set on CHARS not parent

// Close onComplete:
splitRef.current.revert();
gsap.set(linkEls, { clearProps: 'opacity,transform' });
```

**Key learning:** Never set opacity/transform on parent elements when using SplitText â€” only animate the split chars themselves.

---

## Session 4 â€” 2026-03-06 (Current)

### Bug fixes continued

#### Text shrinking on second open
**Symptom:** Second time opening menu, all text in center gets smaller.

**Cause:** `clearProps: 'all'` in the close `onComplete` was nuking inline `font-size` and `color` styles set directly on the `<a>` elements via React's `style` prop.

**Fix:** Changed both instances of `clearProps: 'all'` â†’ `clearProps: 'opacity,transform'` â€” only wipe what GSAP animated, leave the rest alone.

---

#### Menu popping open on page reload
**Symptom:** On hard refresh, menu briefly flashes open.

**Cause:** React renders the overlay (at `xPercent: 0` / no transform) before the GSAP `didMount` effect runs and parks it at `xPercent: -100`. There's a 1-frame flash.

**Fix:** Added `visibility: 'hidden'` directly to the overlay's inline style in the JSX â€” hides it before any JS runs. Then in `didMount`, GSAP sets `xPercent: -100, visibility: 'visible'` so it's off-screen but fully under GSAP control for all subsequent animations.

```jsx
// In JSX:
<div ref={overlayRef} style={{ visibility: 'hidden', ... }}>

// In useEffect didMount:
gsap.set(overlayRef.current, { xPercent: -100, visibility: 'visible' });
```

---

#### Hamburger button stopped working after visibility fix
**Cause:** `transform: 'translateX(-100%)'` was added inline (first attempt at flash fix) â€” this conflicted with GSAP's `xPercent` control. GSAP sets its own transform via matrix, and React's inline style transform blocked/overrode it.

**Fix:** Removed the inline `transform`. Switched to `visibility: 'hidden'` approach instead (see above). `visibility` doesn't interfere with GSAP transforms at all.

---

### Page transition animations

#### Punchy/energetic version (built first)
Triggered on Residential / Commercial button click:
1. Buttons split â€” orange slams left (`x: -130%`), outline slams right (`x: 130%`), both `expo.in`
2. Candy bar wipes left (`x: -105%`, `expo.in`)
3. White flash overlay slams on video (`opacity 0â†’1` in 60ms)
4. Video scale punch (`scale: 1.05`, `power3.out`)
5. Content swaps (state update)
6. Flash fades out, video scales back, candy bar sweeps in from right, buttons reset

#### Elegant/smooth version (final)
Same trigger, completely different feel (~1.4s total):
1. **Buttons** fade and sink together (`opacity: 0, y: 8`, `power2.in`, stagger `0.06`)
2. **Candy bar** glides out left on long silky `power3.inOut` (0.65s)
3. **Video** dims to 25% opacity + breathes in slightly (`scale: 1.02`, `power2.inOut`)
4. Content swaps at the still/quiet moment (at 0.55s)
5. **Video blooms back** to full opacity + scale (`power2.out`, 0.8s)
6. **Candy bar drifts in** from right (`power3.out`, 0.75s)
7. **Buttons rise** back up staggered (`opacity: 1, y: 0`, `power2.out`, stagger `0.08`)

Refs used: `videoAreaRef`, `candyBarRef`, `btnResRef`, `btnComRef`, `flashRef`

---

### Deployment

#### Build error fixed
- `SlideCounter.tsx` was importing `SLIDES` from `@/lib/constants` â€” that export didn't exist (dead component from v1). Deleted the file.

#### Vercel deployment
- Deployed to `ro-unlimited-v2` Vercel project under `nates-projects-795d90f3` scope
- Sanity env vars passed: `NEXT_PUBLIC_SANITY_PROJECT_ID`, `NEXT_PUBLIC_SANITY_DATASET`, `NEXT_PUBLIC_SANITY_API_VERSION`, `SANITY_API_READ_TOKEN`
- Live at: `https://ro-unlimited-v2-ex1ssx7p6-nates-projects-795d90f3.vercel.app`

#### DNS â€” IONOS
- Domain `rounlimited-v2.nexavisiongroup.com` added to Vercel project
- CNAME record created in IONOS zone `bc8b00fa-7a3f-11f0-8177-0a5864440d79`:
  - `rounlimited-v2.nexavisiongroup.com` â†’ `cname.vercel-dns.com` (TTL: 3600)
- Propagation: 5â€“60 minutes

---

## Key Files
| File | Purpose |
|------|---------|
| `src/components/HomeClient.tsx` | Main client component â€” all animation logic lives here |
| `src/lib/gsap-config.ts` | GSAP plugin registration (SplitText, ScrollTrigger) |
| `src/app/page.tsx` | Server component â€” fetches Sanity data, renders HomeClient |
| `src/lib/sanity.ts` | Sanity client config |

## Credentials
Stored in `C:\Users\databackup\PROJECT_INFO.md` and `.env.local` - NOT in this repo.
- Sanity project ID: `ndwy9k1c`, dataset: `production`
