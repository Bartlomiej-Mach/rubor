import type { ReactNode } from 'react';
import styles from '~/components/ui/Button/Button.module.scss';

interface Props {
  tone: 'shade' | 'ink' | 'base' | 'page';
  href: string;
  children: ReactNode;
}

export default function ButtonLink({ tone, href, children }: Props) {
  return (
    <a className={`${styles.button} text-label`} data-tone={tone} href={href}>
      {children}
    </a>
  );
}
