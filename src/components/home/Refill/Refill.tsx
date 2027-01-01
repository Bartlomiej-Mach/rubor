import { useStore } from '@nanostores/react';
import { useEffect, useRef, type CSSProperties } from 'react';
import ButtonLink from '~/components/ui/ButtonLink/ButtonLink';
import {
  $changeLines,
  $isApart,
  $isClickedIn,
  $isFlooded,
  $isRefillShown,
  $refillEdges,
  $refillPose,
} from '~/stores/refill';
import { $shadeId, showRefillShade } from '~/stores/shade';
import { getRefillShade, getShadeVariables, type Shade } from '~/utils/shade';
import { parts } from './Refill.data';
import styles from './Refill.module.scss';

interface Props {
  shades: Shade[];
}

export default function Refill({ shades }: Props) {
  const refill = getRefillShade(shades, useStore($shadeId));
  const isShown = useStore($isRefillShown);
  const isApart = useStore($isApart);
  const isFlooded = useStore($isFlooded);
  const isClickedIn = useStore($isClickedIn);
  const changeLines = useStore($changeLines);
  const section = useRef<HTMLElement>(null);

  useEffect(() => showRefillShade(refill), [refill]);

  useEffect(() => {
    const { style } = section.current!;
    const stopPose = $refillPose.subscribe(({ cover, drift }) => {
      style.setProperty('--cover', `${cover}`);
      style.setProperty('--drift', `${drift}`);
    });
    const stopEdges = $refillEdges.subscribe(({ flood: { x, y, radius } }) =>
      style.setProperty('--flood', `circle(${radius}px at ${x}px ${y}px)`),
    );
    return () => {
      stopPose();
      stopEdges();
    };
  }, []);

  return (
    <section
      ref={section}
      className={styles.refill}
      data-shown={isShown}
      data-flooded={isFlooded}
      aria-label="Refill"
    >
      <div className={styles.flood} />
      <div className={styles.keep} data-replaced={changeLines > 0}>
        <h2 className={styles.title}>
          {['Keep', 'the', 'case.'].map((word) => (
            <span key={word} className={styles.word}>
              {word}{' '}
            </span>
          ))}
        </h2>
        <p className={`${styles.intro} text-body-m`} data-replaced={isClickedIn}>
          The case is metal and made to stay.
          <br /> Bored of a shade? Twist it out, click in a new one.
        </p>
      </div>
      <ul role="list" data-shown={isApart}>
        {parts.map(({ id, name, description }) => (
          <li key={id} className={styles.part} data-part={id}>
            <h3 className={styles.name}>{name}</h3>
            <p className="text-body-s">{description}</p>
          </li>
        ))}
      </ul>
      <h2 className={`${styles.title} ${styles.change}`}>
        {['Change', 'your', 'mind.'].map((word, index) => (
          <span key={word} className={styles.word} data-shown={index < changeLines}>
            <span>{word} </span>
          </span>
        ))}
      </h2>
      <div
        className={styles.next}
        style={getShadeVariables(refill) as CSSProperties}
        data-shown={isClickedIn}
      >
        <ButtonLink tone="shade" href="/#shades">
          Pick your next shade
        </ButtonLink>
      </div>
    </section>
  );
}
