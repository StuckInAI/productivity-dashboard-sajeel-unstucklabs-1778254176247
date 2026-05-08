import { TrendingUp, TrendingDown } from 'lucide-react';
import clsx from 'clsx';
import styles from '@/components/ui/StatCard.module.css';
import type { StatCard as StatCardType } from '@/types';

type StatCardProps = {
  card: StatCardType;
};

export default function StatCard({ card }: StatCardProps) {
  const isPositive = card.change >= 0;

  return (
    <div className={clsx(styles.card, styles[card.color])}>
      <div className={styles.top}>
        <p className={styles.label}>{card.label}</p>
        <span className={clsx(styles.badge, isPositive ? styles.up : styles.down)}>
          {isPositive ? <TrendingUp size={12} /> : <TrendingDown size={12} />}
          {Math.abs(card.change)}%
        </span>
      </div>
      <p className={styles.value}>{card.value}</p>
      <p className={styles.sub}>{card.changeLabel}</p>
      <div className={styles.bar}>
        <div className={styles.barFill} style={{ width: `${Math.min(Math.abs(card.change) * 3, 100)}%` }} />
      </div>
    </div>
  );
}
