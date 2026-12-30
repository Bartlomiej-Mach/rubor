import { atom } from 'nanostores';
import { getShadeVariables, type Shade } from '~/utils/shade';

export const $shadeId = atom('loud-cherry');

export const $hasChosenShade = atom(false);

export function showShade(shade: Shade) {
  $shadeId.set(shade.id);
  Object.entries(getShadeVariables(shade)).forEach(([name, value]) =>
    document.documentElement.style.setProperty(name, value),
  );
}

export function chooseShade(shade: Shade) {
  $hasChosenShade.set(true);
  showShade(shade);
}
