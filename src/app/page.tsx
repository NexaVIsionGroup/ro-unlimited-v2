import { getSlides } from '@/sanity/client';
import { INTRO_SLIDE, RESIDENTIAL_SLIDES, COMMERCIAL_SLIDES } from '@/lib/constants';
import HomeClient from '@/components/HomeClient';

function mergeWithSanity(fallbacks: any[], sanitySlides: any[]) {
  return fallbacks.map((fb) => {
    const match = sanitySlides?.find((s: any) => s.order === fb.order);
    return {
      ...fb,
      videoUrl: match?.videoUrl || null,
      posterUrl: match?.posterUrl || null,
      label: match?.label?.trim() || fb.label,
      headline: match?.headline?.trim() || fb.headline,
      body: match?.body?.trim() || fb.body,
      ctaText: match?.ctaText?.trim() || fb.ctaText || null,
      ctaLink: match?.ctaLink?.trim() || fb.ctaLink || null,
    };
  });
}

export default async function HomePage() {
  const sanitySlides = (await getSlides()) || [];

  const intro = {
    ...INTRO_SLIDE,
    videoUrl: sanitySlides.find((s: any) => s.order === 0)?.videoUrl || null,
    posterUrl: sanitySlides.find((s: any) => s.order === 0)?.posterUrl || null,
    ctaText: null,
    ctaLink: null,
  };

  const residential = mergeWithSanity(RESIDENTIAL_SLIDES, sanitySlides);
  const commercial = mergeWithSanity(COMMERCIAL_SLIDES, sanitySlides);

  return (
    <HomeClient
      intro={intro}
      residential={residential}
      commercial={commercial}
    />
  );
}
