import { atom, computed } from 'nanostores';
import { PHONE_WIDTH } from '~/config/breakpoints';
import { $smearBox } from './swipe';

export interface FilmPose {
  growth: number;
  retreat: number;
}

export interface Circle {
  x: number;
  y: number;
  radius: number;
}

export const $filmPose = atom<FilmPose>({ growth: 0, retreat: 0 });

const between = (from: number, to: number, progress: number) => from + (to - from) * progress;

function growFromEdge(width: number, height: number, growth: number): Circle {
  const isPhone = width < PHONE_WIDTH;
  const x = width * (isPhone ? 0.5 : 1.2);
  const y = height * (isPhone ? 1.2 : 0.52);
  const hidden = isPhone ? y - height : x - width;
  return { x, y, radius: between(hidden, Math.hypot(x, y), growth) };
}

export function getCircleFromTop(width: number, height: number, growth: number): Circle {
  const x = width / 2;
  const hidden = width < PHONE_WIDTH ? height * 0.2 : width * 0.79;
  return { x, y: -hidden, radius: between(hidden, Math.hypot(x, height + hidden), growth) };
}

export const $filmCircle = computed(
  [$filmPose, $smearBox],
  ({ growth, retreat }, { stageWidth, stageHeight }) =>
    retreat > 0
      ? getCircleFromTop(stageWidth, stageHeight, 1 - retreat)
      : growFromEdge(stageWidth, stageHeight, growth),
);

export const $isFilmOpen = computed($filmPose, ({ growth, retreat }) => growth > 0 && retreat < 1);
