export const untilLogoRises = (logo: HTMLElement) =>
  Promise.all(logo.getAnimations({ subtree: true }).map(({ finished }) => finished));

export const getLetters = (logo: HTMLElement) => logo.querySelectorAll('path');
