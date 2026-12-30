import { useStore } from '@nanostores/react';
import { useRef, useState } from 'react';
import ShadeLayer from '~/components/home/ShadeLayer/ShadeLayer';
import Button from '~/components/ui/Button/Button';
import ShadePicker from '~/components/ui/ShadePicker/ShadePicker';
import { lipstickPrice } from '~/config/site';
import { useAutoplay } from '~/hooks/useAutoplay';
import { useShadeLayers } from '~/hooks/useShadeLayers';
import { addToBag } from '~/stores/bag';
import { $shadeId } from '~/stores/shade';
import { $isAtStart } from '~/stores/swipe';
import { formatPrice } from '~/utils/format';
import { formatShadeNumber, getShadeVariables, type Shade } from '~/utils/shade';
import styles from './Start.module.scss';

interface Props {
  shades: Shade[];
}

const paintPage = (shade: Shade) =>
  Object.entries(getShadeVariables(shade)).forEach(([name, value]) =>
    document.documentElement.style.setProperty(name, value),
  );

export default function Start({ shades }: Props) {
  const shadeId = useStore($shadeId);
  const isAtStart = useStore($isAtStart);
  const shade = shades.find(({ id }) => id === shadeId)!;
  const { layers, pour, settle } = useShadeLayers(shade);
  const section = useRef<HTMLElement>(null);
  const [hasChosen, setHasChosen] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [isFocused, setIsFocused] = useState(false);

  const selectShade = (next: Shade, dot: DOMRect) => {
    $shadeId.set(next.id);
    paintPage(next);
    pour(next, { x: dot.left + dot.width / 2, y: dot.top + dot.height / 2 });
  };

  const chooseShade = (next: Shade, dot: DOMRect) => {
    setHasChosen(true);
    selectShade(next, dot);
  };

  const showNextShade = () => {
    const next = shades[(shades.indexOf(shade) + 1) % shades.length]!;
    const dot = section.current!.querySelector(`input[value="${next.id}"]`)!;
    selectShade(next, dot.getBoundingClientRect());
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
          <ShadeLayer key={key} {...layer} onSettle={() => settle(key)} />
        ))}
      </div>
      <div
        className={styles.controls}
        data-controls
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
          <ShadePicker shades={shades} selectedId={shadeId} onSelect={chooseShade} />
        </div>
        <Button onClick={() => addToBag(shadeId, 'satin')}>
          Add to bag, {formatPrice(lipstickPrice)}
        </Button>
      </div>
    </section>
  );
}
