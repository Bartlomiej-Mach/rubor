import { atom } from 'nanostores';
import { getShadeVariables, type Shade } from '~/utils/shade';

export const $shadeId = atom('loud-cherry');

export const $hasChosenShade = atom(false);

const paintPage = (variables: Record<string, string>) =>
  Object.entries(variables).forEach(([name, value]) =>
    document.documentElement.style.setProperty(name, value),
  );

export function showShade(shade: Shade) {
  $shadeId.set(shade.id);
  paintPage(getShadeVariables(shade));
}

export function showRefillShade(shade: Shade) {
  const {
    '--shade-base': base,
    '--shade-paper': paper,
    '--shade-small-text': smallText,
  } = getShadeVariables(shade);
  paintPage({ '--refill-base': base, '--refill-paper': paper, '--refill-small-text': smallText });
}

export function chooseShade(shade: Shade) {
  $hasChosenShade.set(true);
  showShade(shade);
}
