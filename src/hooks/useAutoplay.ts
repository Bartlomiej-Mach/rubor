import { useEffect, useEffectEvent, useState, type RefObject } from 'react';
import { prefersReducedMotion } from '~/scripts/motion';

interface Options {
  view: RefObject<HTMLElement | null>;
  step: string;
  isPaused: boolean;
  onNext: () => void;
}

const STEP_DURATION = 5000;

export function useAutoplay({ view, step, isPaused, onNext }: Options) {
  const [isInView, setIsInView] = useState(false);
  const [isTabActive, setIsTabActive] = useState(true);
  const showNext = useEffectEvent(onNext);
  const isPlaying = isInView && isTabActive && !isPaused;

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => setIsInView(entry!.isIntersecting), {
      threshold: 0.6,
    });
    observer.observe(view.current!);
    return () => observer.disconnect();
  }, [view]);

  useEffect(() => {
    const update = () => setIsTabActive(!document.hidden);
    update();
    document.addEventListener('visibilitychange', update);
    return () => document.removeEventListener('visibilitychange', update);
  }, []);

  useEffect(() => {
    if (!isPlaying || prefersReducedMotion()) return;
    const timer = window.setTimeout(() => showNext(), STEP_DURATION);
    return () => window.clearTimeout(timer);
  }, [isPlaying, step]);
}
