import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { prefersReducedMotion } from '~/scripts/motion';

export function revealFooter(wordmark: HTMLElement) {
  if (prefersReducedMotion()) return;
  gsap.registerPlugin(ScrollTrigger);

  gsap.from(wordmark.querySelectorAll('path'), {
    y: 480,
    duration: 0.9,
    stagger: 0.07,
    ease: 'power3.out',
    scrollTrigger: { trigger: wordmark, start: 'top 90%' },
  });
}
