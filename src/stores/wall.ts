import { atom, computed } from 'nanostores';

export const $wallTop = atom(Infinity);

export const $isWallUnderHeader = computed($wallTop, (top) => top <= 0);
