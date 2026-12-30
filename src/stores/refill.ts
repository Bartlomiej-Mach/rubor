import { atom, computed } from 'nanostores';
import { $filmPose, getCircleFromTop } from './film';
import { $smearBox } from './swipe';

export interface RefillPose {
  cover: number;
  drop: number;
  split: number;
  eject: number;
  join: number;
  insert: number;
  flood: number;
  drift: number;
}

export const $refillPose = atom<RefillPose>({
  cover: 0,
  drop: 0,
  split: 0,
  eject: 0,
  join: 0,
  insert: 0,
  flood: 0,
  drift: 0,
});

export const $isTryOnShown = computed(
  [$filmPose, $refillPose],
  ({ growth }, { cover }) => growth === 1 && cover < 1,
);

export const $isRefillShown = computed($refillPose, ({ cover }) => cover > 0);

export const $isApart = computed($refillPose, ({ split, eject }) => split > 0.85 && eject < 0.05);

export const $isFlooded = computed($refillPose, ({ flood }) => flood > 0.5);

const LINE_STARTS = [0.08, 0.4, 0.65];

export const $changeLines = computed(
  $refillPose,
  ({ flood }) => LINE_STARTS.filter((start) => flood > start).length,
);

export const $isClickedIn = computed($refillPose, ({ insert }) => insert === 1);

export const $refillEdges = computed(
  [$refillPose, $smearBox],
  ({ cover, flood }, { stageWidth, stageHeight }) => ({
    top: (1 - cover) * stageHeight,
    flood: getCircleFromTop(stageWidth, stageHeight, flood),
  }),
);
