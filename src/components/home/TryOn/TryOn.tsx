import { useStore } from '@nanostores/react';
import { useState } from 'react';
import FinishPicker from '~/components/ui/FinishPicker/FinishPicker';
import LipsPhoto from '~/components/ui/LipsPhoto/LipsPhoto';
import Button from '~/components/ui/Button/Button';
import ShadePicker from '~/components/ui/ShadePicker/ShadePicker';
import { finishes, type Finish } from '~/config/finishes';
import { lipstickPrice } from '~/config/site';
import { addToBag } from '~/stores/bag';
import { $isTryOnShown } from '~/stores/refill';
import { $shadeId, chooseShade } from '~/stores/shade';
import { formatPrice } from '~/utils/format';
import type { Shade } from '~/utils/shade';
import styles from './TryOn.module.scss';

interface Props {
  shades: Shade[];
}

export default function TryOn({ shades }: Props) {
  const shadeId = useStore($shadeId);
  const isShown = useStore($isTryOnShown);
  const [finish, setFinish] = useState<Finish>('satin');
  const shade = shades.find(({ id }) => id === shadeId)!;
  const { description } = finishes.find(({ id }) => id === finish)!;

  return (
    <section className={styles.tryOn} data-shown={isShown} aria-labelledby="try-on-title">
      <LipsPhoto image={shade.lips[finish]} label={`Lips in ${shade.name}, ${finish}`} />
      <div className={styles.panel}>
        <h2 id="try-on-title" className={styles.title}>
          Try it on
        </h2>
        <p className={`${styles.intro} text-body-m`}>
          Your camera stays off. Pick a shade and a finish, the lips on the left change at once.
        </p>
        <FinishPicker layout="list" shade={shade} selected={finish} onSelect={setFinish} />
        <div className={styles.order}>
          <div className={styles.shade}>
            <p className={styles.choice}>
              <span className="text-label">{shade.name}</span>
              <span className={`${styles.finish} text-body-s`}>{description}</span>
            </p>
            <ShadePicker tone="page" shades={shades} selectedId={shadeId} onSelect={chooseShade} />
          </div>
          <Button tone="ink" onClick={() => addToBag(shadeId, finish)}>
            Add to bag, {formatPrice(lipstickPrice)}
          </Button>
        </div>
      </div>
    </section>
  );
}
