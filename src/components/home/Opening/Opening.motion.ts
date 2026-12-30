import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import { prefersReducedMotion } from '~/scripts/motion';
import { $filmPose } from '~/stores/film';
import { $refillPose } from '~/stores/refill';
import { $swipePose } from '~/stores/swipe';

function createSwipe(stage: HTMLElement, caption: gsap.core.Timeline) {
  const pose = { ...$swipePose.get() };
  const publish = () => {
    stage.style.setProperty('--exit', `${pose.exit}`);
    $swipePose.set({ ...pose });
    if (pose.leave === 1) caption.play();
    else caption.reverse();
  };

  const timeline = gsap
    .timeline({ defaults: { ease: 'none' }, onUpdate: publish })
    .to(pose, { exit: 1, duration: 0.2 }, 0)
    .to(pose, { travel: 1, duration: 0.27, ease: 'power2.inOut' }, 0.03)
    .to(pose, { paint: 1.08, duration: 0.55 }, 0.3)
    .to(pose, { leave: 1, duration: 0.02 }, 0.85);

  return { timeline, publish };
}

function createFilm(stage: HTMLElement) {
  const pose = { ...$filmPose.get() };
  const dim = stage.querySelector('[data-dim]');
  const publish = () => $filmPose.set({ ...pose });

  const timeline = gsap
    .timeline({ defaults: { ease: 'none' }, onUpdate: publish })
    .to(pose, { growth: 1, duration: 0.37, ease: 'sine.inOut' }, 0)
    .from(dim, { opacity: 0, duration: 0.1 }, 0.38)
    .from(stage.querySelectorAll('[data-word]'), { opacity: 0, duration: 0.06 }, 0.38)
    .fromTo(
      stage.querySelectorAll('[data-word] > span'),
      { opacity: 0.15 },
      { opacity: 1, duration: 0.06, stagger: 0.022 },
      0.46,
    )
    .to([dim, stage.querySelector('[data-statement]')], { opacity: 0, duration: 0.08 }, 1.02)
    .to(pose, { retreat: 1, duration: 0.3, ease: 'sine.inOut' }, 1.08)
    .to({}, { duration: 0.12 });

  return { timeline, publish };
}

function createRefill() {
  const pose = { ...$refillPose.get() };
  const publish = () => $refillPose.set({ ...pose });

  const timeline = gsap
    .timeline({ defaults: { ease: 'none' }, onUpdate: publish })
    .to(pose, { cover: 1, duration: 0.34 }, 0)
    .to(pose, { drop: 1, duration: 0.26, ease: 'power2.out' }, 0.26)
    .to(pose, { split: 1, duration: 0.26, ease: 'sine.inOut' }, 0.46)
    .to(pose, { eject: 1, duration: 0.16, ease: 'power2.in' }, 0.9)
    .to(pose, { join: 1, duration: 0.18, ease: 'sine.inOut' }, 0.94)
    .to(pose, { flood: 1, duration: 0.28, ease: 'sine.inOut' }, 1.06)
    .to(pose, { insert: 0.84, duration: 0.16, ease: 'power2.out' }, 1.06)
    .to(pose, { insert: 1, duration: 0.06, ease: 'power3.in' }, 1.22)
    .to(pose, { drift: 1, duration: 0.28, ease: 'power1.in' }, 1.42);

  return { timeline, publish };
}

const getStickyLength = (track: HTMLElement, stage: HTMLElement) =>
  track.offsetHeight - stage.offsetHeight - parseFloat(getComputedStyle(stage).marginBottom);

export function playOpening(track: HTMLElement, stage: HTMLElement) {
  if (prefersReducedMotion()) return;
  gsap.registerPlugin(ScrollTrigger, SplitText);

  const captionEntrance = gsap.timeline({ paused: true });
  const swipe = createSwipe(stage, captionEntrance);
  const film = createFilm(stage);
  const refill = createRefill();
  const timeline = gsap
    .timeline({
      scrollTrigger: {
        trigger: track,
        scrub: 0.7,
        start: 'top top',
        end: () => `+=${getStickyLength(track, stage)}`,
        onRefresh: () => {
          swipe.publish();
          film.publish();
          refill.publish();
        },
      },
    })
    .add(swipe.timeline, 0)
    .add(film.timeline, 0.95)
    .add(refill.timeline, 2.45);

  const caption = SplitText.create(stage.querySelector('[data-caption]'), {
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
