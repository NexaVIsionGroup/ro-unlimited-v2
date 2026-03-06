import { createClient } from 'next-sanity';
import { projectId, dataset, apiVersion } from '@/sanity/env';

export const client = createClient({
  projectId,
  dataset,
  apiVersion,
  useCdn: true,
});

// Fetch all slides ordered by slide number
export async function getSlides() {
  return client.fetch(`
    *[_type == "slide"] | order(order asc) {
      order,
      label,
      headline,
      body,
      ctaText,
      ctaLink,
      "videoUrl": video.asset->url,
      "posterUrl": posterImage.asset->url
    }
  `);
}
