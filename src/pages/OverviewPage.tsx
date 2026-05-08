import StatCard from '@/components/ui/StatCard';
import Card from '@/components/ui/Card';
import BarChart from '@/components/ui/BarChart';
import LineChart from '@/components/ui/LineChart';
import DonutChart from '@/components/ui/DonutChart';
import { statCards, revenueData, trafficData, activities, deviceData } from '@/data/mockData';
import type { ActivityItem } from '@/types';
import styles from '@/pages/OverviewPage.module.css';
import { PlusCircle, FileClock } from 'lucide-react';

const activityColors: Record<ActivityItem['type'], string> = {
  create: 'var(--color-success)',
  update: 'var(--color-primary)',
  delete: 'var(--color-danger)',
  login: 'var(--color-info)',
};

export default function OverviewPage() {
  return (
    <div className={styles.page}>
      {/* Stats */}
      <div className={styles.statsGrid}>
        {statCards.map((card) => (
          <StatCard key={card.id} card={card} />
        ))}
      </div>

      {/* Charts Row */}
      <div className={styles.chartsRow}>
        <Card
          title="Revenue Overview"
          subtitle="Monthly revenue vs target"
          className={styles.chartWide}
          action={
            <span className={styles.legend}>
              <span className={styles.dot} style={{ background: 'var(--color-primary)' }} /> Revenue
              <span className={styles.dot} style={{ background: 'var(--color-info)' }} /> Target
            </span>
          }
        >
          <BarChart data={revenueData} height={180} />
        </Card>

        <Card title="Traffic This Week" subtitle="Daily visitor count" className={styles.chartNarrow}>
          <LineChart data={trafficData} height={180} />
        </Card>
      </div>

      {/* Bottom Row */}
      <div className={styles.bottomRow}>
        {/* Activity Feed */}
        <Card
          title="Recent Activity"
          subtitle="Latest actions across the platform"
          className={styles.activity}
          action={<FileClock size={16} color="var(--color-text-muted)" />}
        >
          <div className={styles.activityList}>
            {activities.map((item) => (
              <div key={item.id} className={styles.activityItem}>
                <div
                  className={styles.activityDot}
                  style={{ background: activityColors[item.type] }}
                />
                <div className={styles.activityBody}>
                  <p className={styles.activityText}>
                    <strong>{item.user}</strong> {item.action}{' '}
                    <span className={styles.activityTarget}>{item.target}</span>
                  </p>
                  <p className={styles.activityTime}>{item.time}</p>
                </div>
              </div>
            ))}
          </div>
        </Card>

        {/* Device Breakdown */}
        <Card
          title="Device Breakdown"
          subtitle="Sessions by device type"
          className={styles.devices}
          action={<PlusCircle size={16} color="var(--color-text-muted)" />}
        >
          <DonutChart segments={deviceData} size={150} />
        </Card>
      </div>
    </div>
  );
}
