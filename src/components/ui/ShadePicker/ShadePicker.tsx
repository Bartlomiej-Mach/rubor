import { useId, type ChangeEvent, type CSSProperties } from 'react';
import type { Shade } from '~/utils/shade';
import styles from './ShadePicker.module.scss';

interface Props {
  tone: 'shade' | 'page';
  shades: Shade[];
  selectedId: string;
  onSelect: (shade: Shade, dot: DOMRect) => void;
}

export default function ShadePicker({ tone, shades, selectedId, onSelect }: Props) {
  const group = useId();

  return (
    <fieldset className={styles.picker} data-tone={tone}>
      <legend className="visually-hidden">Shade</legend>
      {shades.map((shade) => (
        <input
          key={shade.id}
          type="radio"
          name={group}
          value={shade.id}
          className={styles.dot}
          style={{ '--dot': shade.base } as CSSProperties}
          aria-label={shade.name}
          checked={shade.id === selectedId}
          onChange={(event: ChangeEvent<HTMLInputElement>) =>
            onSelect(shade, event.currentTarget.getBoundingClientRect())
          }
        />
      ))}
    </fieldset>
  );
}
