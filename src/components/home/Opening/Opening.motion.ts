import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { prefersReducedMotion } from '~/scripts/motion';
import { $swipePose } from '~/stores/swipe';

export function playOpening(track: HTMLElement, stage: HTMLElement) {
  if (prefersReducedMotion()) return;
  gsap.registerPlugin(ScrollTrigger);

  const pose = { ...$swipePose.get() };
  const timeline = gsap.timeline({
    defaults: { ease: 'none' },
    onUpdate: () => $swipePose.set({ ...pose }),
    scrollTrigger: {
      trigger: track,
      pin: stage,
      pinSpacing: false,
      scrub: 0.7,
      start: 'top top',
      end: 'bottom bottom',
      invalidateOnRefresh: true,
    },
  });

  timeline
    .to(pose, { travel: 1, duration: 0.27, ease: 'power2.inOut' }, 0.03)
    .to(pose, { paint: 1, duration: 0.55 }, 0.3)
    .to(pose, { leave: 1, duration: 0.15, ease: 'power1.in' }, 0.85);

  return () => {
    timeline.scrollTrigger!.kill(true);
    timeline.kill();
  };
}
