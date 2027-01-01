import { useGLTF } from '@react-three/drei';
import { addAfterEffect, useThree } from '@react-three/fiber';
import { useLayoutEffect } from 'react';
import type { MeshPhysicalMaterial } from 'three';
import modelUrl from '~/assets/models/rubor-lipstick.glb?url';
import { changeShade, enter } from '~/components/three/Lipstick/Lipstick.motion';
import { $lipstickStage } from '~/stores/lipstick';
import { $shadeId } from '~/stores/shade';
import { $swipePose } from '~/stores/swipe';
import type { Shade } from '~/utils/shade';

export function useLipstickModel(shades: Shade[]) {
  const { scene, nodes, materials } = useGLTF(modelUrl);
  const invalidate = useThree((state) => state.invalidate);
  const material = materials['Rubor Shade'] as MeshPhysicalMaterial;

  useLayoutEffect(() => {
    scene.traverse((part) => {
      part.frustumCulled = false;
    });
    const stop = addAfterEffect(() => {
      $lipstickStage.set('drawn');
      stop();
    });
    return stop;
  }, [scene]);

  useLayoutEffect(() => {
    const getBase = (shadeId: string) => shades.find(({ id }) => id === shadeId)!.base;

    material.color.set(getBase($shadeId.get()));
    if ($swipePose.get().travel === 0) enter(scene, invalidate);
    return $shadeId.listen((shadeId) => changeShade(scene, material, getBase(shadeId), invalidate));
  }, [scene, material, shades, invalidate]);

  return { scene, nodes, material };
}
