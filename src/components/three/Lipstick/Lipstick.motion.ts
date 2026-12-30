import gsap from 'gsap';
import {
  Color,
  MathUtils,
  type MeshPhysicalMaterial,
  type Object3D,
  type PerspectiveCamera,
} from 'three';
import { prefersReducedMotion } from '~/scripts/motion';
import type { SmearBox, SwipePose } from '~/stores/swipe';

interface Size {
  width: number;
  height: number;
}

export interface Rig {
  tip: Object3D;
  float: Object3D;
  drift: { x: number; y: number; tiltX: number; tiltZ: number };
}

const TURN = Math.PI * 2;
const POUR = { duration: 0.9, ease: 'power2.inOut', overwrite: true };
const FLOAT = { ease: 'sine.inOut', repeat: -1, yoyo: true };

export const TIP = { x: -0.598, y: 7.096, z: -0.319 };
const SLEEVE_WIDTH = 1.668;
const PAINT_CENTER = 0.51;
const TILT = MathUtils.degToRad(58);
const WOBBLE = MathUtils.degToRad(3.5);

const { lerp } = MathUtils;

export function enter(lipstick: Object3D, onUpdate: () => void) {
  if (prefersReducedMotion()) return;
  gsap.from(lipstick.position, { y: -8, duration: 1.2, ease: 'expo.out', onUpdate });
}

export function levitate(drift: Rig['drift'], onUpdate: () => void) {
  const stop = () => gsap.killTweensOf(drift);
  if (prefersReducedMotion()) return stop;
  gsap.fromTo(drift, { y: -0.14 }, { y: 0.14, duration: 2.6, ...FLOAT, onUpdate });
  gsap.fromTo(drift, { x: -0.1 }, { x: 0.1, duration: 3.7, ...FLOAT });
  gsap.fromTo(drift, { tiltZ: 0.035 }, { tiltZ: -0.035, duration: 4.7, ...FLOAT });
  gsap.fromTo(drift, { tiltX: -0.03 }, { tiltX: 0.04, duration: 4.1, ...FLOAT });
  return stop;
}

export function place(
  { tip, float, drift }: Rig,
  { travel, paint, leave }: SwipePose,
  smear: SmearBox,
  size: Size,
  camera: PerspectiveCamera,
) {
  const rest = 1 - travel;
  float.position.set(drift.x * rest, drift.y * rest, 0);
  float.rotation.set(drift.tiltX * rest, 0, drift.tiltZ * rest);

  const viewHeight = 2 * camera.position.z * Math.tan(MathUtils.degToRad(camera.fov / 2));
  const unit = viewHeight / size.height;
  const bob = Math.sin(paint * Math.PI * 6) * smear.height * 0.02;
  const lift = leave * smear.height * 0.35;
  const left = lerp(smear.left + smear.width * paint, size.width * 1.1, leave);
  const top = smear.top + smear.height * PAINT_CENTER + bob - lift;
  const x = (left - size.width / 2) * unit;
  const y = camera.position.y - (top - size.height / 2) * unit;
  const arc = Math.sin(travel * Math.PI) * 0.4;
  const sleeveWidth = Math.min(size.height * 0.29, smear.width * 0.32);

  tip.position.set(lerp(TIP.x, x, travel), lerp(TIP.y, y, travel) + arc, lerp(TIP.z, 0, travel));
  tip.rotation.z = TILT * travel - Math.sin(paint * Math.PI * 3) * WOBBLE;
  tip.scale.setScalar(lerp(1, (sleeveWidth * unit) / SLEEVE_WIDTH, travel));
}

export function changeShade(
  lipstick: Object3D,
  material: MeshPhysicalMaterial,
  base: string,
  onUpdate: () => void,
) {
  const color = new Color(base);

  if (prefersReducedMotion()) {
    material.color.copy(color);
    onUpdate();
    return;
  }

  const { r, g, b } = color;
  const nextTurn = (Math.round(lipstick.rotation.y / TURN) + 1) * TURN;
  gsap.to(material.color, { r, g, b, ...POUR, onUpdate });
  gsap.to(lipstick.rotation, { y: nextTurn, ...POUR, onUpdate });
}
