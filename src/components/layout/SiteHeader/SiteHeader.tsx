import { useStore } from '@nanostores/react';
import { useEffect, useRef } from 'react';
import { site } from '~/config/site';
import { $bagCount } from '~/stores/bag';
import { $filmCircle } from '~/stores/film';
import { $isPageCovered } from '~/stores/swipe';
import styles from './SiteHeader.module.scss';

export default function SiteHeader() {
  const isPageCovered = useStore($isPageCovered);
  const bagCount = useStore($bagCount);

  const header = useRef<HTMLElement>(null);

  useEffect(
    () =>
      $filmCircle.subscribe(({ x, y, radius }) =>
        header.current!.querySelectorAll('a, button').forEach((element) => {
          const { left, top, width, height } = element.getBoundingClientRect();
          const distance = Math.hypot(left + width / 2 - x, top + height / 2 - y);
          element.toggleAttribute('data-on-film', distance < radius);
        }),
      ),
    [],
  );

  return (
    <header ref={header} className={styles.header} data-on-page={isPageCovered}>
      <a className={`${styles.logo} text-logo`} href="/">
        {site.name}
      </a>
      <nav className={`${styles.nav} text-label`} aria-label="Main">
        <a className={styles.shades} href="/#shades">
          Shades
        </a>
        <button type="button">
          Bag (<span aria-live="polite">{bagCount}</span>)
        </button>
      </nav>
    </header>
  );
}
