import { useState } from 'react';
import type { LipsImage } from '~/utils/shade';
import styles from './LipsPhoto.module.scss';

interface Props {
  image: LipsImage;
  label: string;
}

export default function LipsPhoto({ image, label }: Props) {
  const [settled, setSettled] = useState(image);
  const layers = settled.src === image.src ? [image] : [settled, image];

  return (
    <div className={styles.frame} role="img" aria-label={label}>
      {layers.map(({ src, srcSet }) => (
        <img
          key={src}
          className={styles.photo}
          src={src}
          srcSet={srcSet}
          sizes="(max-width: 767px) 330vw, 102vw"
          alt=""
          loading="lazy"
          onLoad={({ currentTarget }) => currentTarget.setAttribute('data-loaded', '')}
          onAnimationEnd={() => setSettled(image)}
        />
      ))}
    </div>
  );
}
