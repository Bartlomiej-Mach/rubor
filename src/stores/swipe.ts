import { atom } from 'nanostores';

export interface SwipePose {
  travel: number;
  paint: number;
  leave: number;
}

export interface SmearBox {
  left: number;
  top: number;
  width: number;
  height: number;
}

export const $swipePose = atom<SwipePose>({ travel: 0, paint: 0, leave: 0 });

export const $smearBox = atom<SmearBox>({ left: 0, top: 0, width: 0, height: 0 });
