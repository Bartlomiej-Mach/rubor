import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import { prefersReducedMotion } from '~/scripts/motion';

export function revealFooter(wordmark: HTMLElement) {
  if (prefersReducedMotion()) return;
  gsap.registerPlugin(ScrollTrigger, SplitText);

  SplitText.create(wordmark, {
    type: 'chars',
    mask: 'chars',
    aria: 'none',
    autoSplit: true,
    onSplit: ({ chars }) =>
      gsap.from(chars, {
        yPercent: 110,
        duration: 0.9,
        stagger: 0.07,
        ease: 'power3.out',
        scrollTrigger: { trigger: wordmark, start: 'top 90%' },
      }),
  });
}
