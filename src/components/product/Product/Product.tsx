import { useStore } from '@nanostores/react';
import { useEffect, useRef, type ReactNode } from 'react';
import ProductPanel from '~/components/product/ProductPanel/ProductPanel';
import ProductViews from '~/components/product/ProductViews/ProductViews';
import LipsPhoto from '~/components/ui/LipsPhoto/LipsPhoto';
import ShadeLayer from '~/components/ui/ShadeLayer/ShadeLayer';
import { site } from '~/config/site';
import { useShadeLayers } from '~/hooks/useShadeLayers';
import { $finish } from '~/stores/product';
import { $shadeId, chooseShade } from '~/stores/shade';
import { getProductUrl, type Shade } from '~/utils/shade';
import styles from './Product.module.scss';
import { followViews, readShadeId } from './Product.motion';

interface Props {
  shades: Shade[];
  children: ReactNode;
}

export default function Product({ shades, children }: Props) {
  const shadeId = useStore($shadeId);
  const finish = useStore($finish);
  const shade = shades.find(({ id }) => id === shadeId)!;
  const { layers, pour, settle } = useShadeLayers(shades);
  const gallery = useRef<HTMLDivElement>(null);
  const tube = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const linked = shades.find(({ id }) => id === readShadeId());
    if (linked) chooseShade(linked);
  }, [shades]);

  useEffect(() => {
    document.title = `${shade.name} | ${site.name}`;
    const { dataset } = document.documentElement;
    if (dataset.pendingShade === shade.id) delete dataset.pendingShade;
  }, [shade]);

  useEffect(() => followViews(gallery.current!), []);

  const handleSelect = (next: Shade, dot: DOMRect) => {
    const { left, top } = tube.current!.getBoundingClientRect();
    pour(next, { x: dot.left + dot.width / 2 - left, y: dot.top + dot.height / 2 - top });
    chooseShade(next);
    history.replaceState(history.state, '', getProductUrl(next.id));
  };

  return (
    <div className={styles.product}>
      <div className={styles.media} data-shade-area>
        <div ref={gallery} className={styles.gallery}>
          <div ref={tube} id="tube" className={styles.slide} data-view="tube" data-shade-source>
            {layers.map(({ key, ...layer }) => (
              <ShadeLayer key={key} {...layer} onSettle={() => settle(key)}>
                <span className={styles.number} aria-hidden="true">
                  {String(layer.shade.order).padStart(2, '0')}
                </span>
              </ShadeLayer>
            ))}
            <div className={styles.lipstick} inert>
              {children}
            </div>
          </div>
          <div id="on-lips" className={`${styles.slide} ${styles.lips}`} data-view="lips">
            <LipsPhoto image={shade.lips[finish]} label={`Lips in ${shade.name}, ${finish}`} />
          </div>
        </div>
        <ProductViews />
      </div>
      <ProductPanel shades={shades} shade={shade} onSelect={handleSelect} />
    </div>
  );
}
