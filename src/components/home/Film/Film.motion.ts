import { prefersReducedMotion } from '~/scripts/motion';
import { $filmCircle, $isFilmOpen } from '~/stores/film';
import { $isPageCovered } from '~/stores/swipe';

export function connectFilm(frame: HTMLElement, video: HTMLVideoElement) {
  if (prefersReducedMotion()) {
    video.preload = 'auto';
    return;
  }

  const stops = [
    $isPageCovered.subscribe((isCovered) => {
      if (isCovered) video.preload = 'auto';
    }),
    $isFilmOpen.subscribe((isOpen) => {
      video.muted = true;
      if (isOpen) video.play().catch(() => undefined);
      else video.pause();
    }),
    $filmCircle.subscribe(({ x, y, radius }) => {
      frame.style.setProperty('--circle', `circle(${radius}px at ${x}px ${y}px)`);
    }),
  ];

  return () => stops.forEach((stop) => stop());
}
