import { useEffect, useRef, type ReactNode } from 'react';
import Film from '~/components/home/Film/Film';
import Refill from '~/components/home/Refill/Refill';
import Start from '~/components/home/Start/Start';
import Swipe from '~/components/home/Swipe/Swipe';
import TryOn from '~/components/home/TryOn/TryOn';
import type { Shade } from '~/utils/shade';
import styles from './Opening.module.scss';
import { playOpening } from './Opening.motion';

interface Props {
  shades: Shade[];
  children: ReactNode;
}

export default function Opening({ shades, children }: Props) {
  const track = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLDivElement>(null);

  useEffect(() => playOpening(track.current!, stage.current!), []);

  return (
    <div ref={track} className={styles.track}>
      <div id="try-on" className={styles.tryOnAnchor} />
      <div ref={stage} className={styles.stage}>
        <Start shades={shades} />
        <Swipe shades={shades} />
        <div className={styles.lipstick} inert>
          {children}
        </div>
        <Film />
        <TryOn shades={shades} />
        <Refill shades={shades} />
      </div>
    </div>
  );
}
