import { Environment, Lightformer } from '@react-three/drei';

export default function StudioLights() {
  return (
    <>
      <directionalLight position={[-6, 4, 7]} intensity={4} />
      <pointLight position={[2.4, 8, 3]} intensity={60} />
      <Environment frames={1} resolution={512}>
        <color attach="background" args={['#6e6264']} />
        <Lightformer position={[-9, 5, 3.5]} scale={[3, 18, 1]} intensity={6} target={[0, 5, 0]} />
        <Lightformer position={[9, 5, 5]} scale={[1.2, 18, 1]} intensity={5} target={[0, 5, 0]} />
        <Lightformer position={[-7, 5, -7]} scale={[4, 18, 1]} intensity={12} target={[0, 5, 0]} />
        <Lightformer position={[7, -1, -7]} scale={[4, 6, 1]} intensity={12} target={[0, 0, 0]} />
        <Lightformer position={[7, 7, -7]} scale={[5, 5, 1]} intensity={1.7} target={[0, 0, 0]} />
        <Lightformer position={[0, 14, 2]} scale={[8, 8, 1]} intensity={0.6} target={[0, 5, 0]} />
      </Environment>
    </>
  );
}
