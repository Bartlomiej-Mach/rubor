import type { ReactNode } from 'react';
import styles from './Button.module.scss';

interface Props {
  tone: 'shade' | 'ink' | 'base';
  onClick: () => void;
  children: ReactNode;
}

export default function Button({ tone, onClick, children }: Props) {
  return (
    <button
      type="button"
      data-tone={tone}
      className={`${styles.button} text-label`}
      onClick={onClick}
    >
      {children}
    </button>
  );
}
