import { useStore } from '@nanostores/react';
import type { CSSProperties } from 'react';
import Button from '~/components/ui/Button/Button';
import FinishPicker from '~/components/ui/FinishPicker/FinishPicker';
import ShadePicker from '~/components/ui/ShadePicker/ShadePicker';
import { finishes } from '~/config/finishes';
import { lipstickPrice, refillPrice } from '~/config/site';
import { addToBag } from '~/stores/bag';
import { $finish } from '~/stores/product';
import { formatPrice } from '~/utils/format';
import type { Shade } from '~/utils/shade';
import styles from './ProductPanel.module.scss';

interface Props {
  shades: Shade[];
  shade: Shade;
  onSelect: (shade: Shade, dot: DOMRect) => void;
}

export default function ProductPanel({ shades, shade, onSelect }: Props) {
  const finish = useStore($finish);
  const { name, description, wordWidths } = shade;
  const size = { '--name-width': wordWidths[0] + wordWidths[1] } as CSSProperties;

  return (
    <div className={styles.panel}>
      <p className={`${styles.kind} text-label`}>
        {finishes.find(({ id }) => id === finish)!.name} lipstick, 3.5 g
      </p>
      <h1 className={styles.name} style={size}>
        {name.split(' ').map((word) => (
          <span key={word}>{word} </span>
        ))}
      </h1>
      <p className={`${styles.description} text-body-m`}>{description}</p>
      <div className={styles.options}>
        <FinishPicker
          layout="grid"
          shade={shade}
          selected={finish}
          onSelect={(next) => $finish.set(next)}
        />
        <ShadePicker tone="page" shades={shades} selectedId={shade.id} onSelect={onSelect} />
      </div>
      <div className={styles.buy}>
        <Button tone="base" onClick={() => addToBag(shade.id, finish)}>
          Add to bag, {formatPrice(lipstickPrice)}
        </Button>
      </div>
      <p className={`${styles.note} text-body-s`}>
        <span className={styles.weight}>3.5 g. </span>
        Refill {formatPrice(refillPrice)}. The case is for keeps.
      </p>
    </div>
  );
}
