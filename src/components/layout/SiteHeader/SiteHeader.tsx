import { useStore } from '@nanostores/react';
import { useEffect, useRef, type MouseEvent } from 'react';
import BagDrawer from '~/components/bag/BagDrawer/BagDrawer';
import Wordmark from '~/components/ui/Wordmark/Wordmark';
import { PHONE_WIDTH } from '~/config/breakpoints';
import { site, type Page } from '~/config/site';
import { $bagCount, $isBagOpen } from '~/stores/bag';
import { $filmCircle, type Circle } from '~/stores/film';
import { $productView } from '~/stores/product';
import { $isTryOnShown, $refillEdges } from '~/stores/refill';
import { $isPageCovered } from '~/stores/swipe';
import { $isWallUnderHeader, $wallTop } from '~/stores/wall';
import type { BagShade } from '~/utils/shade';
import styles from './SiteHeader.module.scss';

interface Props {
  page: Page;
  shades: BagShade[];
}

const opensTab = ({ ctrlKey, metaKey, shiftKey }: MouseEvent) => ctrlKey || metaKey || shiftKey;

export default function SiteHeader({ page, shades }: Props) {
  const isPageCovered = useStore($isPageCovered);
  const isTryOnShown = useStore($isTryOnShown);
  const isWallUnderHeader = useStore($isWallUnderHeader);
  const productView = useStore($productView);
  const bagCount = useStore($bagCount);

  const header = useRef<HTMLElement>(null);

  useEffect(() => {
    const mark = (name: string, isUnder: (x: number, y: number) => boolean) =>
      header.current!.querySelectorAll('a').forEach((element) => {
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

  const returnToHero = (event: MouseEvent) => {
    if (page !== 'home' || opensTab(event)) return;
    event.preventDefault();
    window.history.replaceState(null, '', '/');
    window.scrollTo(0, 0);
  };

  const openDrawer = (event: MouseEvent) => {
    if (page === 'bag' || opensTab(event) || window.innerWidth < PHONE_WIDTH) return;
    event.preventDefault();
    $isBagOpen.set(true);
  };

  return (
    <>
      <header
        ref={header}
        className={styles.header}
        data-page={page}
        data-view={productView}
        data-on-page={isPageCovered}
        data-on-try-on={isTryOnShown}
        data-above-wall={isWallUnderHeader}
      >
        <a className={styles.logo} href="/" aria-label={site.name} onClick={returnToHero}>
          <Wordmark />
        </a>
        <nav className={`${styles.nav} text-label`} aria-label="Main">
          <a className={styles.shades} href="/#shades">
            Shades
          </a>
          <a href="/bag" onClick={openDrawer}>
            Bag (<span aria-live="polite">{bagCount}</span>)
          </a>
        </nav>
      </header>
      <BagDrawer shades={shades} />
    </>
  );
}
