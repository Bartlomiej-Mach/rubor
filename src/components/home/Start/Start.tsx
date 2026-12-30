import { useStore } from '@nanostores/react';
import { useRef, useState, type ReactNode } from 'react';
import ShadeLayer from '~/components/home/ShadeLayer/ShadeLayer';
import Button from '~/components/ui/Button/Button';
import ShadePicker from '~/components/ui/ShadePicker/ShadePicker';
import { lipstickPrice } from '~/config/site';
import { useAutoplay } from '~/hooks/useAutoplay';
import { useShadeLayers } from '~/hooks/useShadeLayers';
import { addToBag } from '~/stores/bag';
import { $shadeId } from '~/stores/shade';
import { formatPrice } from '~/utils/format';
import { formatShadeNumber, getShadeVariables, type Shade } from '~/utils/shade';
import styles from './Start.module.scss';

interface Props {
  shades: Shade[];
  children: ReactNode;
}

const paintPage = (shade: Shade) =>
  Object.entries(getShadeVariables(shade)).forEach(([name, value]) =>
    document.documentElement.style.setProperty(name, value),
  );

export default function Start({ shades, children }: Props) {
  const shadeId = useStore($shadeId);
  const shade = shades.find(({ id }) => id === shadeId)!;
  const { layers, pour, settle } = useShadeLayers(shade);
  const section = useRef<HTMLElement>(null);
  const [hasChosen, setHasChosen] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [isFocused, setIsFocused] = useState(false);

  const selectShade = (next: Shade, dot: DOMRect) => {
    $shadeId.set(next.id);
    paintPage(next);
    pour(next, { x: dot.left + dot.width / 2, y: dot.top + dot.height / 2 + window.scrollY });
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
    isPaused: hasChosen || isHovered || isFocused,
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
      <div className={styles.lipstick} aria-hidden="true">
        {children}
      </div>
      <div
        className={styles.controls}
        onPointerEnter={() => setIsHovered(true)}
        onPointerLeave={() => setIsHovered(false)}
        onFocus={() => setIsFocused(true)}
        onBlur={() => setIsFocused(false)}
      >
        <div>
          <p className="text-label">{formatShadeNumber(shade.order)}</p>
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
