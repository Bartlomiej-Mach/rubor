import { atom } from 'nanostores';
import type { Finish } from '~/config/finishes';

export type ProductView = 'tube' | 'lips';

export const $productView = atom<ProductView>('tube');

export const $finish = atom<Finish>('satin');
