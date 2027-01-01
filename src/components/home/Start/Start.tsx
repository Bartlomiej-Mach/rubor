import { useStore } from '@nanostores/react';
import { useRef, useState } from 'react';
import ShadeName from '~/components/home/ShadeName/ShadeName';
import Button from '~/components/ui/Button/Button';
import ShadeLayer from '~/components/ui/ShadeLayer/ShadeLayer';
import ShadePicker from '~/components/ui/ShadePicker/ShadePicker';
import { lipstickPrice } from '~/config/site';
import { useAutoplay } from '~/hooks/useAutoplay';
import { useShadeLayers } from '~/hooks/useShadeLayers';
import { addToBag } from '~/stores/bag';
import { $hasChosenShade, $shadeId, chooseShade, showShade } from '~/stores/shade';
import { $isAtStart } from '~/stores/swipe';
import { formatPrice } from '~/utils/format';
import { formatShadeNumber, type Shade } from '~/utils/shade';
import styles from './Start.module.scss';

interface Props {
  shades: Shade[];
}

export default function Start({ shades }: Props) {
  const shadeId = useStore($shadeId);
  const isAtStart = useStore($isAtStart);
  const hasChosen = useStore($hasChosenShade);
  const shade = shades.find(({ id }) => id === shadeId)!;
  const { layers, pour, settle } = useShadeLayers(shades);
  const section = useRef<HTMLElement>(null);
  const [isHovered, setIsHovered] = useState(false);
  const [isFocused, setIsFocused] = useState(false);

  const pourFrom = (dot: DOMRect, next: Shade) =>
    pour(next, { x: dot.left + dot.width / 2, y: dot.top + dot.height / 2 });

  const handleSelect = (next: Shade, dot: DOMRect) => {
    pourFrom(dot, next);
    chooseShade(next);
  };

  const showNextShade = () => {
    const next = shades[(shades.indexOf(shade) + 1) % shades.length]!;
    const dot = section.current!.querySelector(`input[value="${next.id}"]`)!;
    pourFrom(dot.getBoundingClientRect(), next);
    showShade(next);
  };

  useAutoplay({
    view: section,
    step: shadeId,
    isPaused: !isAtStart || hasChosen || isHovered || isFocused,
    onNext: showNextShade,
  });

  return (
    <section ref={section} className={styles.start}>
      <h1 className="visually-hidden">{shade.name}</h1>
      <div aria-hidden="true">
        {layers.map(({ key, ...layer }) => (
          <ShadeLayer key={key} {...layer} onSettle={() => settle(key)}>
            <ShadeName shade={layer.shade} />
          </ShadeLayer>
        ))}
      </div>
      <div
        className={styles.controls}
        data-shown={isAtStart}
        onPointerEnter={() => setIsHovered(true)}
        onPointerLeave={() => setIsHovered(false)}
        onFocus={() => setIsFocused(true)}
        onBlur={() => setIsFocused(false)}
      >
        <div className={styles.shade}>
          <p className={`${styles.number} text-label`}>
            {formatShadeNumber(shade.order)}
            <span className={styles.summary}>, satin, 3.5 g</span>
          </p>
          <p className={`${styles.details} text-body-s`}>
            Satin lipstick, 3.5 g<br />
            One coat, all evening.
          </p>
          <ShadePicker tone="shade" shades={shades} selectedId={shadeId} onSelect={handleSelect} />
        </div>
        <Button tone="shade" onClick={() => addToBag(shadeId, 'satin')}>
          Add to bag, {formatPrice(lipstickPrice)}
        </Button>
      </div>
    </section>
  );
}
