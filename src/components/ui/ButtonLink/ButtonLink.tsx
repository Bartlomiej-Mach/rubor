import type { ReactNode } from 'react';
import styles from '~/components/ui/Button/Button.module.scss';

interface Props {
  href: string;
  children: ReactNode;
}

export default function ButtonLink({ href, children }: Props) {
  return (
    <a className={`${styles.button} text-label`} data-tone="shade" href={href}>
      {children}
    </a>
  );
}
