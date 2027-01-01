import { prefersReducedMotion } from '~/scripts/motion';
import { $filmCircle, $isFilmOpen } from '~/stores/film';
import { $isPageCovered } from '~/stores/swipe';

export function connectFilm(frame: HTMLElement, video: HTMLVideoElement) {
  if (prefersReducedMotion()) {
    video.preload = 'auto';
    return;
  }

  const syncPlayback = () => {
    video.muted = true;
    if ($isFilmOpen.get()) video.play().catch(retryOnTouch);
    else video.pause();
  };
  const retryOnTouch = () => window.addEventListener('touchend', syncPlayback, { once: true });

  const stops = [
    $isPageCovered.subscribe((isCovered) => {
      if (isCovered) video.preload = 'auto';
    }),
    $isFilmOpen.subscribe(syncPlayback),
    () => window.removeEventListener('touchend', syncPlayback),
    $filmCircle.subscribe(({ x, y, radius }) => {
      frame.style.setProperty('--circle', `circle(${radius}px at ${x}px ${y}px)`);
    }),
  ];

  return () => stops.forEach((stop) => stop());
}
