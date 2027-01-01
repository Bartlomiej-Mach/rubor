import { atom } from 'nanostores';

export const $isCurtainClosed = atom(
  !import.meta.env.SSR && 'curtain' in document.documentElement.dataset,
);
