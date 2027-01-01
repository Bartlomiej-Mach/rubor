import type { CSSProperties } from 'react';
import type { Shade } from '~/utils/shade';
import styles from './ShadeName.module.scss';

interface Props {
  shade: Shade;
}

export default function ShadeName({ shade: { name, wordWidths } }: Props) {
  return (
    <div
      className={styles.name}
      style={{ '--widest-word': Math.max(...wordWidths) } as CSSProperties}
    >
      {name.split(' ').map((word, position) => (
        <span
          key={word}
          className={styles.word}
          style={{ '--word-width': wordWidths[position] } as CSSProperties}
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
