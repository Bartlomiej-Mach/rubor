import { useStore } from '@nanostores/react';
import BagList from '~/components/bag/BagList/BagList';
import BagSummary from '~/components/bag/BagSummary/BagSummary';
import ButtonLink from '~/components/ui/ButtonLink/ButtonLink';
import { $bag, $isBagLoaded } from '~/stores/bag';
import type { BagShade } from '~/utils/shade';
import styles from './Bag.module.scss';

interface Props {
  shades: BagShade[];
}

export default function Bag({ shades }: Props) {
  const items = useStore($bag);
  const isLoaded = useStore($isBagLoaded, { ssr: 'initial' });
  const isEmpty = items.length === 0;

  return (
    <div className={styles.bag}>
      {isLoaded && isEmpty && (
        <div className={styles.empty}>
          <h1 className={`${styles.title} text-display-s`}>Your bag is empty</h1>
          <p>Find a shade you like and it will wait for you here.</p>
          <ButtonLink tone="ink" href="/#shades">
            See all shades
          </ButtonLink>
        </div>
      )}
      {isLoaded && !isEmpty && (
        <div className={styles.columns}>
          <div>
            <h1 className={`${styles.title} text-display-s`}>Bag</h1>
            <BagList layout="page" items={items} shades={shades} />
          </div>
          <BagSummary />
        </div>
      )}
    </div>
  );
}
