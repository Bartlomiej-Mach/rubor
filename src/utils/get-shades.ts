import { getCollection } from 'astro:content';
import type { Shade } from './shade';

export async function getShades(): Promise<Shade[]> {
  const entries = await getCollection('shades');
  return entries
    .map(({ id, data }) => ({ id, ...data }))
    .toSorted((first, second) => first.order - second.order);
}
