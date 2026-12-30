import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { prefersReducedMotion } from '~/scripts/motion';
import { $wallTop } from '~/stores/wall';

const HIDDEN = 'inset(0% 100% 0% 0%)';
const DRAWN = 'inset(0% 0% 0% 0%)';

export function revealWall(section: HTMLElement) {
  if (prefersReducedMotion()) return;
  gsap.registerPlugin(ScrollTrigger);

  const context = gsap.context(() => {
    gsap.from('[data-line] > span', {
      yPercent: 110,
      duration: 0.9,
      stagger: 0.12,
      ease: 'power3.out',
      scrollTrigger: { trigger: section, start: 'top 60%' },
    });
    gsap.utils.toArray<HTMLElement>('[data-swatch]').forEach((swatch) =>
      gsap.fromTo(
        swatch,
        { clipPath: HIDDEN },
        {
          clipPath: DRAWN,
          duration: 0.9,
          ease: 'power2.inOut',
          scrollTrigger: { trigger: swatch, start: 'top 88%' },
        },
      ),
    );
  }, section);

  return () => context.revert();
}

export function followWall(section: HTMLElement, onCenterChange: (shadeId?: string) => void) {
  const isTouch = window.matchMedia('(hover: none)').matches;

  const follow = () => {
    $wallTop.set(section.getBoundingClientRect().top);
    if (!isTouch) return;

    const center = window.innerHeight / 2;
    const row = [...section.querySelectorAll<HTMLElement>('[data-row]')].find((element) => {
      const { top, bottom } = element.getBoundingClientRect();
      return top <= center && bottom > center;
    });
    onCenterChange(row?.dataset.row);
  };

  follow();
  window.addEventListener('scroll', follow, { passive: true });
  window.addEventListener('resize', follow);
  return () => {
    window.removeEventListener('scroll', follow);
    window.removeEventListener('resize', follow);
  };
}
