import BagRow from '~/components/bag/BagRow/BagRow';
import type { BagItem } from '~/stores/bag';
import type { BagShade } from '~/utils/shade';
import styles from './BagList.module.scss';

interface Props {
  layout: 'drawer' | 'page';
  items: BagItem[];
  shades: BagShade[];
}

export default function BagList({ layout, items, shades }: Props) {
  return (
    <ul className={styles.list} data-layout={layout} role="list">
      {items.map((item) => (
        <BagRow
          key={`${item.shadeId}-${item.finish}`}
          layout={layout}
          item={item}
          shade={shades.find(({ id }) => id === item.shadeId)!}
        />
      ))}
    </ul>
  );
}
