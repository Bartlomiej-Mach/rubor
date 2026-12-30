import type { CollectionEntry } from 'astro:content';
import type { CSSProperties } from 'react';
import type { Finish } from '~/config/finishes';

export interface LipsImage {
  src: string;
  srcSet: string;
}

export type Shade = Omit<CollectionEntry<'shades'>['data'], 'lips'> & {
  id: string;
  lips: Record<Finish, LipsImage>;
};

export const getShadeVariables = ({ base, paper, ink, smallText }: Shade) =>
  ({
    '--shade-base': base,
    '--shade-paper': paper,
    '--shade-ink': ink,
    '--shade-small-text': smallText === 'paper' ? paper : 'var(--color-ink)',
  }) as CSSProperties;

export const formatShadeNumber = (order: number) => `No. ${String(order).padStart(2, '0')}`;
