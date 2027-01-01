import type { CSSProperties } from 'react';
import { finishes } from '~/config/finishes';
import { lipstickPrice } from '~/config/site';
import { setQuantity, type BagItem } from '~/stores/bag';
import { formatPrice } from '~/utils/format';
import type { BagShade } from '~/utils/shade';
import styles from './BagRow.module.scss';

interface Props {
  layout: 'drawer' | 'page';
  item: BagItem;
  shade: BagShade;
}

export default function BagRow({ layout, item, shade }: Props) {
  const { quantity } = item;
  const { name, base, tube } = shade;
  const finish = finishes.find(({ id }) => id === item.finish)!.name;
  const label = `${name}, ${finish}`;

  return (
    <li className={styles.row} data-layout={layout}>
      <div className={styles.picture} style={{ '--picture-base': base } as CSSProperties}>
        <img src={tube.src} width={tube.width} height={tube.height} alt="" />
      </div>
      <p className={`${styles.name} text-heading-card`}>{name}</p>
      <p className={`${styles.finish} text-body-s`}>
        {finish}
        <span className={styles.weight}>, 3.5 g</span>
      </p>
      <div className={`${styles.quantity} text-label`} role="group" aria-label={label}>
        <button
          type="button"
          aria-label={quantity === 1 ? `Remove ${label}` : `One less ${label}`}
          onClick={() => setQuantity(item, quantity - 1)}
        >
          −
        </button>
        <span aria-live="polite">{quantity}</span>
        <button
          type="button"
          aria-label={`One more ${label}`}
          onClick={() => setQuantity(item, quantity + 1)}
        >
          +
        </button>
      </div>
      <p className={`${styles.price} text-label`}>{formatPrice(quantity * lipstickPrice)}</p>
      <button
        type="button"
        className={`${styles.remove} text-label`}
        aria-label={`Remove ${label}`}
        onClick={() => setQuantity(item, 0)}
      >
        Remove
      </button>
    </li>
  );
}
