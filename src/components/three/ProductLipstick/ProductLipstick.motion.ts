import gsap from 'gsap';
import type { MeshPhysicalMaterial } from 'three';
import type { Finish } from '~/config/finishes';
import { prefersReducedMotion } from '~/scripts/motion';

const SURFACES = {
  matte: { roughness: 0.72, clearcoat: 0 },
  satin: { roughness: 0.34, clearcoat: 0.25 },
  gloss: { roughness: 0.2, clearcoat: 0.5 },
} as const;

export function changeFinish(material: MeshPhysicalMaterial, finish: Finish, onUpdate: () => void) {
  const duration = prefersReducedMotion() ? 0 : 0.6;
  gsap.to(material, { ...SURFACES[finish], duration, overwrite: 'auto', onUpdate });
}
