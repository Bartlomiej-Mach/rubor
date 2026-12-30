import { atom, computed } from 'nanostores';
import { PHONE_WIDTH } from '~/config/breakpoints';
import { $smearBox } from './swipe';

export interface FilmCircle {
  x: number;
  y: number;
  radius: number;
}

export const $filmGrowth = atom(0);

export const $filmCircle = computed(
  [$filmGrowth, $smearBox],
  (growth, { stageWidth, stageHeight }): FilmCircle => {
    const isPhone = stageWidth < PHONE_WIDTH;
    const x = stageWidth * (isPhone ? 0.5 : 1.2);
    const y = stageHeight * (isPhone ? 1.2 : 0.52);
    const hidden = isPhone ? y - stageHeight : x - stageWidth;
    const full = Math.hypot(x, y);
    return { x, y, radius: hidden + (full - hidden) * growth };
  },
);

export const $isFilmOpen = computed($filmGrowth, (growth) => growth > 0);
