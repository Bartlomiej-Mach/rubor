import { useStore } from '@nanostores/react';
import { useEffect, useRef } from 'react';
import { site, type Page } from '~/config/site';
import { $bagCount } from '~/stores/bag';
import { $filmCircle, type Circle } from '~/stores/film';
import { $productView } from '~/stores/product';
import { $isTryOnShown, $refillEdges } from '~/stores/refill';
import { $isPageCovered } from '~/stores/swipe';
import { $isWallUnderHeader, $wallTop } from '~/stores/wall';
import styles from './SiteHeader.module.scss';

interface Props {
  page: Page;
}

export default function SiteHeader({ page }: Props) {
  const isPageCovered = useStore($isPageCovered);
  const isTryOnShown = useStore($isTryOnShown);
  const isWallUnderHeader = useStore($isWallUnderHeader);
  const productView = useStore($productView);
  const bagCount = useStore($bagCount);

  const header = useRef<HTMLElement>(null);

  useEffect(() => {
    const mark = (name: string, isUnder: (x: number, y: number) => boolean) =>
      header.current!.querySelectorAll('a, button').forEach((element) => {
        const { left, top, width, height } = element.getBoundingClientRect();
        element.toggleAttribute(name, isUnder(left + width / 2, top + height / 2));
      });
    const isInside = ({ x, y, radius }: Circle, left: number, top: number) =>
      Math.hypot(left - x, top - y) < radius;

    const stopFilm = $filmCircle.subscribe((circle) =>
      mark('data-on-film', (left, top) => isInside(circle, left, top)),
    );
    const stopRefill = $refillEdges.subscribe((edges) => {
      mark('data-on-refill', (_, top) => top > edges.top);
      mark('data-on-flood', (left, top) => isInside(edges.flood, left, top));
    });
    const stopWall = $wallTop.subscribe((wallTop) =>
      mark('data-on-wall', (_, top) => top > wallTop),
    );
    return () => {
      stopFilm();
      stopRefill();
      stopWall();
    };
  }, []);

  return (
    <header
      ref={header}
      className={styles.header}
      data-page={page}
      data-view={productView}
      data-on-page={isPageCovered}
      data-on-try-on={isTryOnShown}
      data-above-wall={isWallUnderHeader}
    >
      <a className={`${styles.logo} text-logo`} href="/">
        {site.name}
      </a>
      <nav className={`${styles.nav} text-label`} aria-label="Main">
        <span className={styles.links}>
          <a href="/#shades">Shades</a>
          <a href="/#try-on">Try on</a>
        </span>
        <button type="button">
          Bag (<span aria-live="polite">{bagCount}</span>)
        </button>
      </nav>
    </header>
  );
}
