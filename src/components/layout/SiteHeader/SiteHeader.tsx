import { useStore } from '@nanostores/react';
import { site } from '~/config/site';
import { $bagCount } from '~/stores/bag';
import styles from './SiteHeader.module.scss';

export default function SiteHeader() {
  const bagCount = useStore($bagCount);

  return (
    <header className={styles.header}>
      <a className={`${styles.logo} text-logo`} href="/">
        {site.name}
      </a>
      <nav className={`${styles.nav} text-label`} aria-label="Main">
        <a href="/#shades">Shades</a>
        <button type="button">
          Bag (<span aria-live="polite">{bagCount}</span>)
        </button>
      </nav>
    </header>
  );
}
