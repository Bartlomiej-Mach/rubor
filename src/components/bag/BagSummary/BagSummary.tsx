import { useStore } from '@nanostores/react';
import ButtonLink from '~/components/ui/ButtonLink/ButtonLink';
import { $bagTotal } from '~/stores/bag';
import { formatPrice } from '~/utils/format';
import styles from './BagSummary.module.scss';

export default function BagSummary() {
  const total = formatPrice(useStore($bagTotal));

  return (
    <section className={styles.summary} aria-label="Summary">
      <dl className={`${styles.costs} text-body-s`}>
        <div className={styles.cost}>
          <dt>Subtotal</dt>
          <dd>{total}</dd>
        </div>
        <div className={styles.cost}>
          <dt>Delivery</dt>
          <dd>Free</dd>
        </div>
      </dl>
      <p className={`${styles.total} text-label`}>
        <span>
          Total<span className={styles.delivery}>, free delivery</span>
        </span>
        <output className={styles.sum}>{total}</output>
      </p>
      <ButtonLink tone="base" href="/checkout">
        Go to checkout
      </ButtonLink>
      <p className={`${styles.note} text-body-s`}>A concept shop. No payment is taken.</p>
    </section>
  );
}
