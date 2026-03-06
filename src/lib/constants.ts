// ============================================
// RO UNLIMITED V2 — SITE CONSTANTS
// ============================================

export const BRAND = {
  name: 'RoU',
  fullName: 'RO Unlimited',
  tagline: 'Commercial • Residential • Development',
  phone: '(864) 304-0139',
  email: 'Rounlimitedco@gmail.com',
  area: 'Upstate South Carolina',
  areaCode: '864',
  experience: '25+',
} as const;

export const COLORS = {
  navy: '#1B2A4A',
  navyDark: '#0F1A30',
  navyLight: '#243756',
  orange: '#D4772C',
  orangeLight: '#E8932D',
  orangeDark: '#B5621E',
  white: '#FFFFFF',
  offWhite: '#F5F5F0',
  dark: '#0D1117',
} as const;

// INTRO slide — shown first, has the two buttons
export const INTRO_SLIDE = {
  order: 0,
  label: 'Experts since 1997',
  headline: `${BRAND.fullName} is a comprehensive construction management team and general contractor.`,
  body: `We create structures that stand the test of time. We do it through expertise, craftsmanship, and attention to every detail — our ingredients for over ${BRAND.experience} years of success.`,
} as const;

// RESIDENTIAL slideshow
export const RESIDENTIAL_SLIDES = [
  {
    order: 10,
    label: 'Residential division',
    headline: 'Custom homes built from the ground up. No shortcuts.',
    body: 'Every custom home we build starts with the land and ends with a finished product that stands apart. Exposed framing, vaulted ceilings, complex gables, mixed-material facades — we specialize in the builds that demand precision and craftsmanship.',
    ctaText: null,
    ctaLink: null,
  },
  {
    order: 11,
    label: 'Our craft',
    headline: 'Luxury finishes that set your home apart.',
    body: 'From custom cabinetry to hand-laid stone, our residential team brings the details that turn a house into a statement. We work directly with homeowners to bring their vision to life — no middlemen, no compromises.',
    ctaText: null,
    ctaLink: null,
  },
  {
    order: 12,
    label: 'Ground up',
    headline: 'We handle everything from land to lockbox.',
    body: 'Site clearing, foundation, framing, roofing, interior finishing — we manage every phase of the build in-house. One team, one point of contact, one standard of quality from start to finish.',
    ctaText: 'Contact us',
    ctaLink: '/contact',
  },
];

// COMMERCIAL slideshow
export const COMMERCIAL_SLIDES = [
  {
    order: 20,
    label: 'Commercial division',
    headline: 'Commercial builds that meet the deadline and exceed the spec.',
    body: 'When commercial developers and project managers vet contractors, they need proof of scale, reliability, and execution. RO Unlimited delivers all three — on time, on budget, no excuses.',
    ctaText: null,
    ctaLink: null,
  },
  {
    order: 21,
    label: 'Scale & capability',
    headline: 'From structural steel to complete tenant buildouts.',
    body: 'Our commercial division handles projects that other contractors won\'t touch. Retail, office, industrial, mixed-use — we bring the equipment, the crew, and the experience to execute at any scale.',
    ctaText: null,
    ctaLink: null,
  },
  {
    order: 22,
    label: 'Partner with us',
    headline: 'Send us your project. Let\'s make it a reality.',
    body: 'Whether you\'re a commercial developer looking for a reliable partner or a project manager who needs ground moved — we\'re ready. RO Unlimited has the experience, the equipment, and the team to deliver.',
    ctaText: 'Contact us',
    ctaLink: '/contact',
  },
];

export const NAV_LINKS = [
  { label: 'Home', href: '/' },
  { label: 'Solutions', href: '/solutions' },
  { label: 'Process', href: '/process' },
  { label: 'Projects', href: '/projects' },
  { label: 'About', href: '/about' },
] as const;

export const NAV_CTA = { label: 'Contact', href: '/contact' } as const;
