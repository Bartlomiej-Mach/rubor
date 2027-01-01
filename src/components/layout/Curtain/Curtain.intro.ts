import gsap from 'gsap';

export const untilLogoRises = (logo: HTMLElement) =>
  Promise.all(logo.getAnimations({ subtree: true }).map(({ finished }) => finished));

export const hideLogo = (logo: HTMLElement) =>
  gsap.to(logo.querySelectorAll('path'), {
    y: -480,
    duration: 0.4,
    stagger: 0.03,
    ease: 'power3.in',
  });
