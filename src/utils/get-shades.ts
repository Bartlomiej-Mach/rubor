import { getImage } from 'astro:assets';
import { getCollection } from 'astro:content';
import type { ImageMetadata } from 'astro';
import type { BagShade, LipsImage, Shade } from './shade';

async function getLipsImage(photo: ImageMetadata): Promise<LipsImage> {
  const { src, srcSet } = await getImage({ src: photo, width: 1920, widths: [1280, 1920, 2560] });
  return { src, srcSet: srcSet.attribute };
}

export async function getShades(): Promise<Shade[]> {
  const entries = await getCollection('shades');
  const shades = await Promise.all(
    entries.map(async ({ id, data }) => ({
      ...data,
      id,
      lips: {
        matte: await getLipsImage(data.lips.matte),
        satin: await getLipsImage(data.lips.satin),
        gloss: await getLipsImage(data.lips.gloss),
      },
    })),
  );
  return shades.toSorted((first, second) => first.order - second.order);
}

export async function getBagShades(): Promise<BagShade[]> {
  const shades = await getCollection('shades');
  return shades.map(({ id, data: { name, base, tube } }) => ({ id, name, base, tube }));
}
