import { Canvas } from '@react-three/fiber';
import { Suspense } from 'react';
import { NeutralToneMapping } from 'three';
import Lipstick from '~/components/three/Lipstick/Lipstick';
import StudioLights from '~/components/three/StudioLights/StudioLights';
import type { Shade } from '~/utils/shade';

interface Props {
  shades: Shade[];
  showTip?: boolean;
}

export default function LipstickCanvas({ shades, showTip = false }: Props) {
  return (
    <Canvas
      frameloop="demand"
      dpr={[1, 2]}
      gl={{ toneMapping: NeutralToneMapping }}
      camera={{ fov: 20, position: [0, 5.2, 15.6], rotation: [0, 0, 0] }}
    >
      <StudioLights />
      <Suspense>
        <Lipstick shades={shades} showTip={showTip} />
      </Suspense>
    </Canvas>
  );
}
