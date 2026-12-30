import type { AnimationEvent, CSSProperties } from 'react';
import type { Point } from '~/hooks/useShadeLayers';
import { getShadeVariables, type Shade } from '~/utils/shade';
import styles from './ShadeLayer.module.scss';

interface Props {
  shade: Shade;
  origin: Point | null;
  onSettle: () => void;
}

const getPourVariables = ({ x, y }: Point) => {
  const radius = Math.hypot(
    Math.max(x, window.innerWidth - x),
    Math.max(y, window.innerHeight - y),
  );
  return { '--pour-x': `${x}px`, '--pour-y': `${y}px`, '--pour-radius': `${radius}px` };
};

export default function ShadeLayer({ shade, origin, onSettle }: Props) {
  const variables = {
    ...getShadeVariables(shade),
    '--widest-word': Math.max(...shade.wordWidths),
    ...(origin && getPourVariables(origin)),
  } as CSSProperties;

  const handleAnimationEnd = ({ target, currentTarget }: AnimationEvent) => {
    if (target === currentTarget) onSettle();
  };

  return (
    <div
      className={styles.layer}
      style={variables}
      data-pouring={origin !== null}
      onAnimationEnd={handleAnimationEnd}
    >
      {shade.name.split(' ').map((word, position) => (
        <span
          key={word}
          className={styles.word}
          style={{ '--word-width': shade.wordWidths[position] } as CSSProperties}
        >
          {[...word].map((letter, index) => (
            <span
              key={index}
              className={styles.letter}
              style={{ '--letter': index } as CSSProperties}
            >
              {letter}
            </span>
          ))}
        </span>
      ))}
    </div>
  );
}
