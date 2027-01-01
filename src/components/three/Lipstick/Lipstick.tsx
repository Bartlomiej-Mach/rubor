import { useFrame, useThree } from '@react-three/fiber';
import { useLayoutEffect, useRef } from 'react';
import type { Group, PerspectiveCamera } from 'three';
import { useLipstickModel } from '~/hooks/useLipstickModel';
import { $refillPose } from '~/stores/refill';
import { $shadeId } from '~/stores/shade';
import { $smearBox, $swipePose } from '~/stores/swipe';
import { getRefillShade, type Shade } from '~/utils/shade';
import { levitate, place, CONTACT_Y } from './Lipstick.motion';
import { closeParts, placeRefill, type Parts } from './Lipstick.refill';

interface Props {
  shades: Shade[];
}

export default function Lipstick({ shades }: Props) {
  const { scene, nodes, material } = useLipstickModel(shades);
  const invalidate = useThree((state) => state.invalidate);
  const advance = useThree((state) => state.advance);
  const contact = useRef<Group>(null);
  const float = useRef<Group>(null);
  const isRefilled = useRef(false);
  const drift = useRef({ x: 0, y: 0, tiltX: 0, tiltZ: 0 });

  useLayoutEffect(() => {
    const draw = () => advance(performance.now());
    const stopPose = $swipePose.listen(draw);
    const stopRefill = $refillPose.listen(draw);
    const stopSmear = $smearBox.listen(draw);
    const stopFloat = levitate(drift.current, () => {
      if ($swipePose.get().travel < 1) invalidate();
    });
    return () => {
      stopPose();
      stopRefill();
      stopSmear();
      stopFloat();
    };
  }, [advance, invalidate]);

  useFrame((state) => {
    const { size } = state;
    const camera = state.camera as PerspectiveCamera;
    const rig = { contact: contact.current!, float: float.current!, drift: drift.current };
    const parts = { bullet: nodes.Bullet, sleeve: nodes.Sleeve, body: nodes.Case } as Parts;
    const swipe = $swipePose.get();
    const refill = $refillPose.get();

    rig.contact.visible = swipe.leave < 1 || refill.drop > 0;

    if (refill.insert > 0 !== isRefilled.current) {
      isRefilled.current = refill.insert > 0;
      const shadeId = $shadeId.get();
      const shade = isRefilled.current
        ? getRefillShade(shades, shadeId)
        : shades.find(({ id }) => id === shadeId)!;
      material.color.set(shade.base);
    }

    if (refill.drop > 0) {
      placeRefill(rig, parts, refill, size, camera);
      return;
    }
    closeParts(parts);
    place(rig, swipe, $smearBox.get(), size, camera);
  });

  return (
    <group ref={contact}>
      <group position={[0, -CONTACT_Y, 0]}>
        <group ref={float}>
          <primitive object={scene} />
        </group>
      </group>
    </group>
  );
}
