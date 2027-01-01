import { finishes, type Finish } from '~/config/finishes';
import type { Shade } from '~/utils/shade';
import styles from './FinishPicker.module.scss';

interface Props {
  layout: 'list' | 'grid';
  shade: Shade;
  selected: Finish;
  onSelect: (finish: Finish) => void;
}

export default function FinishPicker({ layout, shade, selected, onSelect }: Props) {
  return (
    <fieldset className={styles.picker} data-layout={layout}>
      <legend className="visually-hidden">Finish</legend>
      {finishes.map(({ id, name, description }) => (
        <label key={id} className={styles.card}>
          <input
            type="radio"
            name="finish"
            value={id}
            className={styles.radio}
            checked={id === selected}
            onChange={() => onSelect(id)}
          />
          <img
            className={styles.swatch}
            src={shade.swatches[id].src}
            width={shade.swatches[id].width}
            height={shade.swatches[id].height}
            alt=""
          />
          <span className={styles.text}>
            <span className={styles.name}>{name}</span>
            <span className={`${styles.description} text-body-s`}>{description}</span>
          </span>
        </label>
      ))}
    </fieldset>
  );
}
