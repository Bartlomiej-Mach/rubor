import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import { prefersReducedMotion } from './motion';

export function initScroll() {
  if (prefersReducedMotion()) return;

  gsap.registerPlugin(ScrollTrigger);
  const lenis = new Lenis({ lerp: 0.12 });
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add((time) => lenis.raf(time * 1000));
  document.addEventListener('click', ({ target }) => {
    if ((target as Element).closest('a')) lenis.reset();
  });
}
