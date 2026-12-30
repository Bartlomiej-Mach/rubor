import type { ReactNode } from 'react';
import styles from './Button.module.scss';

interface Props {
  onClick: () => void;
  children: ReactNode;
}

export default function Button({ onClick, children }: Props) {
  return (
    <button type="button" className={`${styles.button} text-label`} onClick={onClick}>
      {children}
    </button>
  );
}
