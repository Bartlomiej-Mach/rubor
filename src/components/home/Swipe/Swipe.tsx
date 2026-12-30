import { useStore } from '@nanostores/react';
import { useEffect, useRef } from 'react';
import { $shadeId } from '~/stores/shade';
import { $smearBox, $swipePose } from '~/stores/swipe';
import type { Shade } from '~/utils/shade';
import styles from './Swipe.module.scss';

interface Props {
  shades: Shade[];
}

export default function Swipe({ shades }: Props) {
  const shadeId = useStore($shadeId);
  const { smear } = shades.find(({ id }) => id === shadeId)!;
  const section = useRef<HTMLElement>(null);
  const image = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const observer = new ResizeObserver(() => {
      const { offsetLeft, offsetTop, offsetWidth, offsetHeight } = image.current!;
      $smearBox.set({
        left: offsetLeft,
        top: offsetTop,
        width: offsetWidth,
        height: offsetHeight,
        stageWidth: section.current!.offsetWidth,
        stageHeight: section.current!.offsetHeight,
      });
    });
    observer.observe(section.current!);
    return () => observer.disconnect();
  }, []);

  useEffect(
    () =>
      $swipePose.subscribe(({ paint }) =>
        image.current!.style.setProperty('--paint', `${paint * 100}%`),
      ),
    [],
  );

  return (
    <section ref={section} className={styles.swipe}>
      <img
        ref={image}
        className={styles.smear}
        src={smear.src}
        width={smear.width}
        height={smear.height}
        alt=""
      />
      <h2 className={styles.statement}>
        One swipe
        <br />
        is plenty
      </h2>
      <p className={`${styles.caption} text-body-l`} data-caption>
        Pigment first, wax second. The colour you see on the tube is the colour you get on the first
        pass.
      </p>
    </section>
  );
}
