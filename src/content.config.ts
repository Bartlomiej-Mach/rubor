import { defineCollection, type SchemaContext } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const hexColor = z.string().regex(/^#[0-9A-F]{6}$/);

const finishImages = (image: SchemaContext['image']) =>
  z.object({ matte: image(), satin: image(), gloss: image() });

const shades = defineCollection({
  loader: glob({ pattern: '*.json', base: './src/content/shades' }),
  schema: ({ image }) =>
    z.object({
      name: z.string(),
      description: z.string(),
      order: z.number().int().positive(),
      base: hexColor,
      paper: hexColor,
      ink: hexColor,
      smallText: z.enum(['paper', 'page-ink']),
      wordWidths: z.tuple([z.number().positive(), z.number().positive()]),
      smear: image(),
      bullet: image(),
      tube: image(),
      swatches: finishImages(image),
      lips: finishImages(image),
    }),
});

export const collections = { shades };
