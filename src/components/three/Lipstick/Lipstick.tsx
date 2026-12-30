import { useGLTF } from '@react-three/drei';
import { useFrame, useThree } from '@react-three/fiber';
import { useLayoutEffect, useRef } from 'react';
import type { Group, MeshPhysicalMaterial, PerspectiveCamera } from 'three';
import modelUrl from '~/assets/models/rubor-lipstick.glb?url';
import { $shadeId } from '~/stores/shade';
import { $smearBox, $swipePose } from '~/stores/swipe';
import type { Shade } from '~/utils/shade';
import { changeShade, enter, levitate, place, TIP } from './Lipstick.motion';

interface Props {
  shades: Shade[];
  showTip: boolean;
}

export default function Lipstick({ shades, showTip }: Props) {
  const { scene, materials } = useGLTF(modelUrl);
  const invalidate = useThree((state) => state.invalidate);
  const advance = useThree((state) => state.advance);
  const tip = useRef<Group>(null);
  const float = useRef<Group>(null);
  const drift = useRef({ x: 0, y: 0, tiltX: 0, tiltZ: 0 });

  useLayoutEffect(() => {
    const material = materials['Rubor Shade'] as MeshPhysicalMaterial;
    const getBase = (shadeId: string) => shades.find(({ id }) => id === shadeId)!.base;

    material.color.set(getBase($shadeId.get()));
    if ($swipePose.get().travel === 0) enter(scene, invalidate);
    return $shadeId.listen((shadeId) => changeShade(scene, material, getBase(shadeId), invalidate));
  }, [scene, materials, shades, invalidate]);

  useLayoutEffect(() => {
    const draw = () => advance(performance.now());
    const stopPose = $swipePose.listen(draw);
    const stopSmear = $smearBox.listen(draw);
    const stopFloat = levitate(drift.current, () => {
      if ($swipePose.get().travel < 1) invalidate();
    });
    return () => {
      stopPose();
      stopSmear();
      stopFloat();
    };
  }, [advance, invalidate]);

  useFrame(({ camera, size }) =>
    place(
      { tip: tip.current!, float: float.current!, drift: drift.current },
      $swipePose.get(),
      $smearBox.get(),
      size,
      camera as PerspectiveCamera,
    ),
  );

  return (
    <group ref={tip}>
      <group position={[-TIP.x, -TIP.y, -TIP.z]}>
        <group ref={float}>
          <primitive object={scene} />
        </group>
      </group>
      {showTip && (
        <mesh renderOrder={1}>
          <sphereGeometry args={[0.07]} />
          <meshBasicMaterial color="#00e5ff" toneMapped={false} depthTest={false} transparent />
        </mesh>
      )}
    </group>
  );
}
