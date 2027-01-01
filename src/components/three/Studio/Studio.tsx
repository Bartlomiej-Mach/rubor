import { Canvas } from '@react-three/fiber';
import { Suspense, type ReactNode } from 'react';
import { NeutralToneMapping } from 'three';
import StudioLights from '~/components/three/StudioLights/StudioLights';
import { $lipstickStage } from '~/stores/lipstick';

interface Props {
  children: ReactNode;
}

export default function Studio({ children }: Props) {
  return (
    <Canvas
      frameloop="demand"
      dpr={[1, 2]}
      gl={{ toneMapping: NeutralToneMapping }}
      camera={{ fov: 20, position: [0, 5.2, 15.6], rotation: [0, 0, 0] }}
      onCreated={() => $lipstickStage.set('engine')}
    >
      <StudioLights />
      <Suspense>{children}</Suspense>
    </Canvas>
  );
}
