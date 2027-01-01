import type { CollectionEntry } from 'astro:content';
import type { Finish } from '~/config/finishes';

export interface LipsImage {
  src: string;
  srcSet: string;
}

export type Shade = Omit<CollectionEntry<'shades'>['data'], 'lips'> & {
  id: string;
  lips: Record<Finish, LipsImage>;
};

export type BagShade = Pick<Shade, 'id' | 'name' | 'base' | 'tube'>;

export const getShadeVariables = ({ base, paper, ink, smallText }: Shade) => ({
  '--shade-base': base,
  '--shade-paper': paper,
  '--shade-ink': ink,
  '--shade-small-text': smallText === 'paper' ? paper : 'var(--color-ink)',
});

export const getRefillShade = (shades: Shade[], shadeId: string) =>
  shades.find(({ id }) => id === (shadeId === 'late-plum' ? 'loud-cherry' : 'late-plum'))!;

export const getProductUrl = (shadeId: string) => `/lipstick?shade=${shadeId}`;

export const formatShadeNumber = (order: number) => `No. ${String(order).padStart(2, '0')}`;
