import clsx from 'clsx';
import styles from '@/components/ui/Badge.module.css';

type BadgeProps = {
  label: string;
  variant?: 'success' | 'danger' | 'warning' | 'info' | 'default';
};

export default function Badge({ label, variant = 'default' }: BadgeProps) {
  return (
    <span className={clsx(styles.badge, styles[variant])}>{label}</span>
  );
}
