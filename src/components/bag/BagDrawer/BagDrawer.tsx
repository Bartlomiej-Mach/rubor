import { useStore } from '@nanostores/react';
import { useEffect, useRef, type MouseEvent } from 'react';
import BagList from '~/components/bag/BagList/BagList';
import ButtonLink from '~/components/ui/ButtonLink/ButtonLink';
import { $bag, $bagTotal, $isBagOpen, connectBag } from '~/stores/bag';
import { formatPrice } from '~/utils/format';
import type { BagShade } from '~/utils/shade';
import styles from './BagDrawer.module.scss';

interface Props {
  shades: BagShade[];
}

const close = () => $isBagOpen.set(false);

const closeOnLeave = ({ target, currentTarget }: MouseEvent) => {
  if (target === currentTarget || (target as Element).closest('a')) close();
};

export default function BagDrawer({ shades }: Props) {
  const items = useStore($bag);
  const total = useStore($bagTotal);
  const isOpen = useStore($isBagOpen);
  const dialog = useRef<HTMLDialogElement>(null);
  const isEmpty = items.length === 0;

  useEffect(connectBag, []);

  useEffect(() => {
    if (isOpen) dialog.current!.showModal();
    else dialog.current!.close();
  }, [isOpen]);

  return (
    <dialog
      ref={dialog}
      className={styles.drawer}
      aria-labelledby="bag-title"
      onClose={close}
      onClick={closeOnLeave}
      data-lenis-prevent
    >
      <div className={styles.content}>
        <div className={styles.header}>
          <h2 id="bag-title" className={`${styles.title} text-display-s`}>
            {isEmpty ? 'Your bag is empty' : 'Bag'}
          </h2>
          <button type="button" className={`${styles.close} text-label`} onClick={close}>
            Close
          </button>
        </div>
        {isEmpty ? (
          <div className={styles.empty}>
            <p>Find a shade you like and it will wait for you here.</p>
            <ButtonLink tone="page" href="/#shades">
              See all shades
            </ButtonLink>
          </div>
        ) : (
          <>
            <BagList layout="drawer" items={items} shades={shades} />
            <footer className={styles.footer}>
              <p className={`${styles.total} text-label`}>
                <span>Total</span>
                <output className={styles.sum}>{formatPrice(total)}</output>
              </p>
              <ButtonLink tone="page" href="/bag">
                Go to checkout
              </ButtonLink>
            </footer>
          </>
        )}
      </div>
    </dialog>
  );
}
