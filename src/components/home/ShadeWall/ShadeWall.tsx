import { useEffect, useRef, useState } from 'react';
import ShadeRow from '~/components/home/ShadeRow/ShadeRow';
import { site } from '~/config/site';
import type { Shade } from '~/utils/shade';
import styles from './ShadeWall.module.scss';
import { followWall, revealWall } from './ShadeWall.motion';

interface Props {
  shades: Shade[];
}

export default function ShadeWall({ shades }: Props) {
  const [activeId, setActiveId] = useState<string>();
  const section = useRef<HTMLElement>(null);

  useEffect(() => revealWall(section.current!), []);
  useEffect(() => followWall(section.current!, setActiveId), []);

  return (
    <section ref={section} id="shades" className={styles.wall} aria-labelledby="shades-title">
      <header className={styles.header}>
        <h2 id="shades-title" className={styles.title}>
          {site.headline.split(/(?<=\.) /).map((sentence) => (
            <span key={sentence} className={styles.line} data-line>
              <span>{sentence} </span>
            </span>
          ))}
        </h2>
        <p className={`${styles.hint} text-body-s`}>Hover a row and the page takes its colour.</p>
        <p className={`${styles.touchHint} text-body-s`}>Tap a shade to open it.</p>
      </header>
      <ul
        className={styles.list}
        role="list"
        onPointerLeave={({ pointerType }) => pointerType === 'mouse' && setActiveId(undefined)}
        onBlur={() => setActiveId(undefined)}
      >
        {shades.map((shade) => (
          <ShadeRow
            key={shade.id}
            shade={shade}
            isActive={shade.id === activeId}
            onActivate={() => setActiveId(shade.id)}
          />
        ))}
      </ul>
    </section>
  );
}
