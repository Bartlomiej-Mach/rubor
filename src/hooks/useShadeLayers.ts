import { useEffect, useState } from 'react';
import { prefersReducedMotion } from '~/scripts/motion';
import { $shadeId } from '~/stores/shade';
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

const findShade = (shades: Shade[], shadeId: string) => shades.find(({ id }) => id === shadeId)!;

export function useShadeLayers(shades: Shade[]) {
  const [layers, setLayers] = useState<Layer[]>(() => [
    { key: 0, shade: findShade(shades, $shadeId.get()), origin: null },
  ]);

  useEffect(
    () =>
      $shadeId.listen((shadeId) =>
        setLayers((current) => {
          const { key, shade } = current.at(-1)!;
          return shade.id === shadeId
            ? current
            : [{ key: key + 1, shade: findShade(shades, shadeId), origin: null }];
        }),
      ),
    [shades],
  );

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
