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
  const variables = getShadeVariables(shade);
  paintPage({
    '--refill-base': variables['--shade-base'],
    '--refill-paper': variables['--shade-paper'],
    '--refill-small-text': variables['--shade-small-text'],
  });
}

export function chooseShade(shade: Shade) {
  $hasChosenShade.set(true);
  showShade(shade);
}
