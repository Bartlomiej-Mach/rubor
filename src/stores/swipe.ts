import { atom, computed } from 'nanostores';

export interface SwipePose {
  exit: number;
  travel: number;
  paint: number;
  leave: number;
}

export interface SmearBox {
  left: number;
  top: number;
  width: number;
  height: number;
  stageWidth: number;
  stageHeight: number;
}

export const $swipePose = atom<SwipePose>({ exit: 0, travel: 0, paint: -0.055, leave: 0 });

export const $isAtStart = computed($swipePose, ({ exit }) => exit === 0);

export const $isPageCovered = computed($swipePose, ({ exit }) => exit > 0.95);

export const $smearBox = atom<SmearBox>({
  left: 0,
  top: 0,
  width: 0,
  height: 0,
  stageWidth: 0,
  stageHeight: 0,
});
