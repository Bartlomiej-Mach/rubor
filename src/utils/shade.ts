import type { CollectionEntry } from 'astro:content';
import type { CSSProperties } from 'react';

export type Shade = CollectionEntry<'shades'>['data'] & { id: string };

export const getShadeVariables = ({ base, paper, ink, smallText }: Shade) =>
  ({
    '--shade-base': base,
    '--shade-paper': paper,
    '--shade-ink': ink,
    '--shade-small-text': smallText === 'paper' ? paper : 'var(--color-ink)',
  }) as CSSProperties;

export const formatShadeNumber = (order: number) => `No. ${String(order).padStart(2, '0')}`;
