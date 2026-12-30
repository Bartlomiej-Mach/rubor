import { Fragment, useEffect, useRef } from 'react';
import desktopVideo from '~/assets/video/swipe-desktop.webm';
import phoneVideo from '~/assets/video/swipe-phone.webm';
import { lines } from './Film.data';
import { connectFilm } from './Film.motion';
import styles from './Film.module.scss';

export default function Film() {
  const frame = useRef<HTMLElement>(null);
  const video = useRef<HTMLVideoElement>(null);

  useEffect(() => connectFilm(frame.current!, video.current!), []);

  return (
    <section ref={frame} className={styles.film}>
      <video
        ref={video}
        className={styles.video}
        preload="none"
        muted
        loop
        playsInline
        aria-hidden="true"
      >
        <source src={phoneVideo} type="video/webm" media="(max-width: 767px)" />
        <source src={desktopVideo} type="video/webm" />
      </video>
      <div className={styles.dim} data-dim />
      <p className={styles.statement} data-statement>
        {lines.map((line) => (
          <span key={line} className={styles.line}>
            {line.split(' ').map((word, index) => (
              <Fragment key={index}>
                <span data-word>
                  <span>{word}</span>
                </span>{' '}
              </Fragment>
            ))}
          </span>
        ))}
      </p>
    </section>
  );
}
