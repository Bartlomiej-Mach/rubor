import { MathUtils, type Object3D, type PerspectiveCamera } from 'three';
import { PHONE_WIDTH } from '~/config/breakpoints';
import type { RefillPose } from '~/stores/refill';
import { CONTACT_Y, getUnit, TIP_Y, type Rig, type Size } from './Lipstick.motion';

export interface Parts {
  bullet: Object3D;
  sleeve: Object3D;
  body: Object3D;
}

const { degToRad, lerp } = MathUtils;

const MIDDLE_Y = TIP_Y / 2;
const APART_SCALE = 0.82;
const APART_LENGTH = 1.17;
const PHONE_TITLE_TOP = 84;
const PHONE_TITLE_LINES = 2.04;
const PHONE_FOOTER_HEIGHT = 92;
const DROP_TILT = degToRad(9);
const DRIFT_TILT = degToRad(-3);

const BULLET = { center: 1.6, home: 5.5, apart: 6.42, tilt: degToRad(-6) };
const SLEEVE = { center: 1.165, home: 3.365, apart: 2.99, tilt: degToRad(6) };
const BODY = { center: 1.475, home: 1.475, apart: -0.31, tilt: degToRad(-6) };

function setPart(part: Object3D, center: number, x: number, y: number, tilt: number) {
  part.position.set(x + Math.sin(tilt) * center, y - Math.cos(tilt) * center, 0);
  part.rotation.z = tilt;
}

export function closeParts({ bullet, sleeve, body }: Parts) {
  setPart(bullet, BULLET.center, 0, BULLET.home, 0);
  setPart(sleeve, SLEEVE.center, 0, SLEEVE.home, 0);
  setPart(body, BODY.center, 0, BODY.home, 0);
}

function moveParts({ bullet, sleeve, body }: Parts, pose: RefillPose) {
  const { split, eject, join, insert } = pose;
  const apart = split * (1 - join);
  setPart(sleeve, SLEEVE.center, 0, lerp(SLEEVE.home, SLEEVE.apart, apart), SLEEVE.tilt * apart);
  setPart(body, BODY.center, 0, lerp(BODY.home, BODY.apart, apart), BODY.tilt * apart);

  if (insert > 0) {
    setPart(bullet, BULLET.center, 0, BULLET.home + (1 - insert) * 7, 0);
    return;
  }
  const y = lerp(BULLET.home, BULLET.apart, split) + eject * 9;
  setPart(bullet, BULLET.center, eject * 1.6, y, BULLET.tilt * split - eject * 0.7);
}

function getFrame({ width, height }: Size) {
  if (width < PHONE_WIDTH) {
    const titleSize = Math.min(width * 0.19, height * 0.11);
    const top = PHONE_TITLE_TOP + titleSize * PHONE_TITLE_LINES;
    const length = (height - top - PHONE_FOOTER_HEIGHT) / APART_LENGTH;
    return { length, middle: top + length * 0.53, shift: width * -0.2, drift: 0 };
  }
  const pixel = Math.min(width / 1920, height / 1080);
  return { length: 810 * pixel, middle: height / 2, shift: 0, drift: 295 * pixel };
}

export function placeRefill(
  { contact, float }: Rig,
  parts: Parts,
  pose: RefillPose,
  size: Size,
  camera: PerspectiveCamera,
) {
  const { drop, split, join, drift } = pose;
  const unit = getUnit(size, camera);
  const frame = getFrame(size);
  const apart = split * (1 - join);
  const scale = ((frame.length * unit) / TIP_Y) * lerp(1, APART_SCALE, apart);
  const tilt = DROP_TILT * (1 - split) + DRIFT_TILT * drift * Math.sign(frame.drift);
  const above = (1 - drop) * size.height;
  const x = frame.shift * apart * unit;
  const y =
    camera.position.y - (frame.middle - size.height / 2 - above + frame.drift * drift) * unit;
  const reach = (CONTACT_Y - MIDDLE_Y) * scale;

  float.position.set(0, 0, 0);
  float.rotation.set(0, 0, 0);
  contact.position.set(x - Math.sin(tilt) * reach, y + Math.cos(tilt) * reach, 0);
  contact.rotation.z = tilt;
  contact.scale.setScalar(scale);
  moveParts(parts, pose);
}
