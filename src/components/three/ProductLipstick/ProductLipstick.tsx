import { useFrame, useThree } from '@react-three/fiber';
import { useEffect, useRef } from 'react';
import type { Group } from 'three';
import { levitate } from '~/components/three/Lipstick/Lipstick.motion';
import { PHONE_WIDTH } from '~/config/breakpoints';
import { useLipstickModel } from '~/hooks/useLipstickModel';
import { $finish, $productView } from '~/stores/product';
import type { Shade } from '~/utils/shade';
import { changeFinish } from './ProductLipstick.motion';

interface Props {
  shades: Shade[];
}

const PHONE_DROP = 0.4;
const FULL_SIZE_ASPECT = 0.86;
const FRAME_BOTTOM = 2.45;

export default function ProductLipstick({ shades }: Props) {
  const { scene, material } = useLipstickModel(shades);
  const invalidate = useThree((state) => state.invalidate);
  const float = useRef<Group>(null);
  const drift = useRef({ x: 0, y: 0, tiltX: 0, tiltZ: 0 });

  useEffect(
    () => $finish.subscribe((finish) => changeFinish(material, finish, invalidate)),
    [material, invalidate],
  );

  useEffect(
    () =>
      levitate(drift.current, () => {
        if ($productView.get() === 'tube') invalidate();
      }),
    [invalidate],
  );

  useFrame(({ size }) => {
    const { x, y, tiltX, tiltZ } = drift.current;
    const drop = window.innerWidth < PHONE_WIDTH ? PHONE_DROP : 0;
    const scale = Math.min(1, size.width / size.height / FULL_SIZE_ASPECT);
    float.current!.scale.setScalar(scale);
    float.current!.position.set(x, y - drop + FRAME_BOTTOM * (1 - scale), 0);
    float.current!.rotation.set(tiltX, 0, tiltZ);
  });

  return (
    <group ref={float}>
      <primitive object={scene} />
    </group>
  );
}
