import styles from '@/components/ui/BarChart.module.css';
import type { ChartDataPoint } from '@/types';

type BarChartProps = {
  data: ChartDataPoint[];
  height?: number;
};

export default function BarChart({ data, height = 160 }: BarChartProps) {
  const max = Math.max(...data.map((d) => Math.max(d.value, d.secondary ?? 0)), 1);

  return (
    <div className={styles.wrapper} style={{ height }}>
      <div className={styles.chart}>
        {data.map((point, i) => (
          <div key={i} className={styles.group}>
            <div className={styles.bars}>
              <div
                className={`${styles.bar} ${styles.primary}`}
                style={{ height: `${(point.value / max) * 100}%` }}
                title={`${point.label}: ${point.value}`}
              />
              {point.secondary !== undefined && (
                <div
                  className={`${styles.bar} ${styles.secondary}`}
                  style={{ height: `${(point.secondary / max) * 100}%` }}
                  title={`${point.label} (secondary): ${point.secondary}`}
                />
              )}
            </div>
            <p className={styles.label}>{point.label}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
