import type { CSSProperties } from 'react';
import { lipstickPrice } from '~/config/site';
import { formatPrice } from '~/utils/format';
import { getProductUrl, getShadeVariables, type Shade } from '~/utils/shade';
import styles from './ShadeRow.module.scss';

interface Props {
  shade: Shade;
  isActive: boolean;
  onActivate: () => void;
}

export default function ShadeRow({ shade, isActive, onActivate }: Props) {
  const { id, name, order, swatches, bullet } = shade;

  return (
    <li
      className={styles.row}
      style={getShadeVariables(shade) as CSSProperties}
      data-row={id}
      data-active={isActive}
      onPointerEnter={({ pointerType }) => pointerType === 'mouse' && onActivate()}
      onFocus={onActivate}
    >
      <a className={styles.link} href={getProductUrl(id)} onClick={onActivate}>
        <span className={`${styles.number} text-label`} aria-hidden="true">
          {String(order).padStart(2, '0')}
        </span>
        <span className={`${styles.name} text-heading-row`}>{name}</span>
        <span className={styles.preview}>
          <img
            className={styles.swatch}
            src={swatches.satin.src}
            width={swatches.satin.width}
            height={swatches.satin.height}
            alt=""
            loading="lazy"
            data-swatch
          />
          <img
            className={styles.bullet}
            src={bullet.src}
            width={bullet.width}
            height={bullet.height}
            alt=""
            loading="lazy"
          />
        </span>
        <span className={`${styles.end} text-label`}>
          <span className={styles.price}>{formatPrice(lipstickPrice)}</span>
          <span className={styles.open} aria-hidden="true">
            Open shade →
          </span>
        </span>
      </a>
    </li>
  );
}
