import { atom } from 'nanostores';

export type LipstickStage = 'waiting' | 'engine' | 'drawn';

export const $lipstickStage = atom<LipstickStage>('waiting');
