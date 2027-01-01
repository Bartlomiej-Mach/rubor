import gsap from 'gsap';
import {
  Color,
  MathUtils,
  type MeshPhysicalMaterial,
  type Object3D,
  type PerspectiveCamera,
} from 'three';
import { PHONE_WIDTH } from '~/config/breakpoints';
import { prefersReducedMotion } from '~/scripts/motion';
import { $isCurtainClosed } from '~/stores/curtain';
import type { SmearBox, SwipePose } from '~/stores/swipe';

export interface Size {
  width: number;
  height: number;
}

export interface Rig {
  contact: Object3D;
  float: Object3D;
  drift: { x: number; y: number; tiltX: number; tiltZ: number };
}

const TURN = Math.PI * 2;
const POUR = { duration: 0.9, ease: 'power2.inOut', overwrite: true };
const FLOAT = { ease: 'sine.inOut', repeat: -1, yoyo: true };

export const CONTACT_Y = 6.197;
const SLEEVE_WIDTH = 1.668;
const PAINT_CENTER = 0.51;
const TILT = MathUtils.degToRad(50);
const WOBBLE = MathUtils.degToRad(3.5);

export const TIP_Y = 7.096;
const PHONE_TIP_TOP = 0.418;
const PHONE_CONTROLS_HEIGHT = 194;
const CASE_RING_DEPTH = 4.5;

const { lerp } = MathUtils;

export const getUnit = ({ height }: Size, { position, fov }: PerspectiveCamera) =>
  (2 * position.z * Math.tan(MathUtils.degToRad(fov / 2))) / height;

function getRest({ width, height }: Size, unit: number, cameraY: number) {
  if (width >= PHONE_WIDTH) return { scale: 1, y: CONTACT_Y };
  const visibleHeight = height * (1 - PHONE_TIP_TOP) - PHONE_CONTROLS_HEIGHT;
  const scale = Math.min(width * 0.2, visibleHeight / CASE_RING_DEPTH) * unit;
  const tipY = cameraY + (0.5 - PHONE_TIP_TOP) * height * unit;
  return { scale, y: tipY - (TIP_Y - CONTACT_Y) * scale };
}

export function enter(lipstick: Object3D, onUpdate: () => void) {
  if (prefersReducedMotion()) return;
  const entrance = gsap.from(lipstick.position, {
    y: -8,
    duration: 1.2,
    ease: 'expo.out',
    paused: true,
    onUpdate,
  });
  $isCurtainClosed.subscribe((isClosed) => entrance.paused(isClosed));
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
  { contact, float, drift }: Rig,
  { travel, paint, leave }: SwipePose,
  smear: SmearBox,
  size: Size,
  camera: PerspectiveCamera,
) {
  const calm = 1 - travel;
  float.position.set(drift.x * calm, drift.y * calm, 0);
  float.rotation.set(drift.tiltX * calm, Math.PI * travel, drift.tiltZ * calm);

  const unit = getUnit(size, camera);
  const rest = getRest(size, unit, camera.position.y);
  const bob = Math.sin(paint * Math.PI * 6) * smear.height * 0.02;
  const lift = leave * smear.height * 0.35;
  const left = lerp(smear.left + smear.width * paint, size.width * 1.1, leave);
  const top = smear.top + smear.height * PAINT_CENTER + bob - lift;
  const x = (left - size.width / 2) * unit;
  const y = camera.position.y - (top - size.height / 2) * unit;
  const arc = Math.sin(travel * Math.PI) * 0.4;
  const sleeveWidth = Math.min(size.height * 0.29, smear.width * 0.35);

  contact.position.set(x * travel, lerp(rest.y, y, travel) + arc, 0);
  contact.rotation.z = (TILT - Math.sin(paint * Math.PI * 3) * WOBBLE) * travel;
  contact.scale.setScalar(lerp(rest.scale, (sleeveWidth * unit) / SLEEVE_WIDTH, travel));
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
