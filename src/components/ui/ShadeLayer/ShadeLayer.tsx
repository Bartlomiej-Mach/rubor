import type { AnimationEvent, CSSProperties, ReactNode } from 'react';
import type { Point } from '~/hooks/useShadeLayers';
import { getShadeVariables, type Shade } from '~/utils/shade';
import styles from './ShadeLayer.module.scss';

interface Props {
  shade: Shade;
  origin: Point | null;
  onSettle: () => void;
  children: ReactNode;
}

const getPourVariables = ({ x, y }: Point) => ({ '--pour-x': `${x}px`, '--pour-y': `${y}px` });

export default function ShadeLayer({ shade, origin, onSettle, children }: Props) {
  const variables = {
    ...getShadeVariables(shade),
    ...(origin && getPourVariables(origin)),
  } as CSSProperties;

  const handleAnimationEnd = ({ target, currentTarget }: AnimationEvent) => {
    if (target === currentTarget) onSettle();
  };

  return (
    <div
      className={styles.layer}
      style={variables}
      data-pouring={origin !== null}
      onAnimationEnd={handleAnimationEnd}
    >
      {children}
    </div>
  );
}
