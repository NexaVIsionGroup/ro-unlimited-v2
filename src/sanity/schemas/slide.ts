import { defineField, defineType } from 'sanity';

export default defineType({
  name: 'slide',
  title: 'Slide',
  type: 'document',
  fields: [
    defineField({
      name: 'order',
      title: 'Slide Order',
      type: 'number',
      description: 'The order this slide appears (0 = intro, 1-6 = content slides)',
      validation: (Rule) => Rule.required().min(0),
    }),
    defineField({
      name: 'label',
      title: 'Label',
      type: 'string',
      description: 'Optional — small text above headline',
    }),
    defineField({
      name: 'headline',
      title: 'Headline',
      type: 'string',
      description: 'Optional — main headline text',
    }),
    defineField({
      name: 'body',
      title: 'Body Text',
      type: 'text',
      rows: 4,
      description: 'Optional — paragraph below the headline',
    }),
    defineField({
      name: 'ctaText',
      title: 'CTA Button Text',
      type: 'string',
      description: 'Optional — e.g. "Discover our story"',
    }),
    defineField({
      name: 'ctaLink',
      title: 'CTA Link',
      type: 'string',
      description: 'Optional — URL the CTA links to',
    }),
    defineField({
      name: 'video',
      title: 'Background Video',
      type: 'file',
      description: 'Vertical video (9:16) for this slide. MP4 recommended.',
      options: {
        accept: 'video/*',
      },
    }),
    defineField({
      name: 'posterImage',
      title: 'Poster Image',
      type: 'image',
      description: 'Optional — still image shown while video loads',
      options: {
        hotspot: true,
      },
    }),
  ],
  orderings: [
    {
      title: 'Slide Order',
      name: 'slideOrder',
      by: [{ field: 'order', direction: 'asc' }],
    },
  ],
  preview: {
    select: {
      title: 'headline',
      subtitle: 'label',
      order: 'order',
      media: 'posterImage',
    },
    prepare({ title, subtitle, order, media }) {
      return {
        title: `Slide ${order ?? '?'}${title ? ` — ${title}` : ''}`,
        subtitle: subtitle ?? '',
        media,
      };
    },
  },
});
