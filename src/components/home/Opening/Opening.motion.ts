import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import { prefersReducedMotion } from '~/scripts/motion';
import { $swipePose } from '~/stores/swipe';

export function playOpening(track: HTMLElement, stage: HTMLElement) {
  if (prefersReducedMotion()) return;
  gsap.registerPlugin(ScrollTrigger, SplitText);

  const pose = { ...$swipePose.get() };
  const captionEntrance = gsap.timeline({ paused: true });
  const timeline = gsap.timeline({
    defaults: { ease: 'none' },
    onUpdate: () => {
      stage.style.setProperty('--exit', `${pose.exit}`);
      $swipePose.set({ ...pose });
      if (pose.leave === 1) captionEntrance.play();
      else captionEntrance.reverse();
    },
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

  const select = gsap.utils.selector(stage);

  timeline
    .to(pose, { exit: 1, duration: 0.2 }, 0)
    .to(select('[data-controls]'), { autoAlpha: 0, duration: 0.08 }, 0)
    .to(pose, { travel: 1, duration: 0.27, ease: 'power2.inOut' }, 0.03)
    .to(pose, { paint: 1.08, duration: 0.55 }, 0.3)
    .to(pose, { leave: 1, duration: 0.02 }, 0.85)
    .to({}, { duration: 0.13 });

  const caption = SplitText.create(select('[data-caption]'), {
    type: 'lines',
    mask: 'lines',
    aria: 'none',
    autoSplit: true,
    onSplit: ({ lines }) => {
      const rise = gsap.from(lines, {
        yPercent: 110,
        rotate: 3,
        transformOrigin: '0% 100%',
        duration: 0.9,
        stagger: 0.12,
        ease: 'power3.out',
      });
      captionEntrance.add(rise, 0);
      return rise;
    },
  });

  return () => {
    caption.revert();
    captionEntrance.kill();
    timeline.scrollTrigger!.kill(true);
    timeline.kill();
  };
}
