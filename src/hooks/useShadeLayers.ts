import { useState } from 'react';
import { prefersReducedMotion } from '~/scripts/motion';
import type { Shade } from '~/utils/shade';

export interface Point {
  x: number;
  y: number;
}

export interface Layer {
  key: number;
  shade: Shade;
  origin: Point | null;
}

export function useShadeLayers(initialShade: Shade) {
  const [layers, setLayers] = useState<Layer[]>([{ key: 0, shade: initialShade, origin: null }]);

  const pour = (shade: Shade, origin: Point) =>
    setLayers((current) => {
      const key = current.at(-1)!.key + 1;
      return prefersReducedMotion()
        ? [{ key, shade, origin: null }]
        : [...current, { key, shade, origin }];
    });

  const settle = (key: number) =>
    setLayers((current) => current.filter((layer) => layer.key >= key));

  return { layers, pour, settle };
}
