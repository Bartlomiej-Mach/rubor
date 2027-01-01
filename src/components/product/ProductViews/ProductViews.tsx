import { useStore } from '@nanostores/react';
import type { MouseEvent } from 'react';
import { prefersReducedMotion } from '~/scripts/motion';
import { $productView } from '~/stores/product';
import styles from './ProductViews.module.scss';

const views = [
  { id: 'tube', anchor: 'tube', label: 'The tube' },
  { id: 'lips', anchor: 'on-lips', label: 'On lips' },
] as const;

export default function ProductViews() {
  const activeView = useStore($productView);

  const scrollToView = (event: MouseEvent, anchor: string) => {
    event.preventDefault();
    document.getElementById(anchor)!.scrollIntoView({
      behavior: prefersReducedMotion() ? 'auto' : 'smooth',
      inline: 'start',
    });
  };

  return (
    <nav className={`${styles.views} text-label`} data-view={activeView} aria-label="Pictures">
      {views.map(({ id, anchor, label }) => (
        <a
          key={id}
          href={`#${anchor}`}
          aria-current={id === activeView}
          onClick={(event) => scrollToView(event, anchor)}
        >
          {label}
        </a>
      ))}
    </nav>
  );
}
