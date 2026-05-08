import Card from '@/components/ui/Card';
import BarChart from '@/components/ui/BarChart';
import LineChart from '@/components/ui/LineChart';
import { revenueData, trafficData } from '@/data/mockData';
import styles from '@/pages/AnalyticsPage.module.css';

const conversionData = [
  { label: 'Jan', value: 3.2 },
  { label: 'Feb', value: 4.1 },
  { label: 'Mar', value: 3.8 },
  { label: 'Apr', value: 5.0 },
  { label: 'May', value: 5.6 },
  { label: 'Jun', value: 4.9 },
  { label: 'Jul', value: 6.2 },
  { label: 'Aug', value: 5.8 },
];

const bounceData = [
  { label: 'Mon', value: 42 },
  { label: 'Tue', value: 38 },
  { label: 'Wed', value: 45 },
  { label: 'Thu', value: 35 },
  { label: 'Fri', value: 30 },
  { label: 'Sat', value: 50 },
  { label: 'Sun', value: 55 },
];

const kpis = [
  { label: 'Avg. Session Duration', value: '4m 32s', delta: '+12s' },
  { label: 'Pages / Session', value: '3.8', delta: '+0.4' },
  { label: 'Conversion Rate', value: '5.8%', delta: '+0.9%' },
  { label: 'Bounce Rate', value: '38.2%', delta: '-3.1%' },
];

export default function AnalyticsPage() {
  return (
    <div className={styles.page}>
      <div className={styles.kpiRow}>
        {kpis.map((kpi) => (
          <div key={kpi.label} className={styles.kpiCard}>
            <p className={styles.kpiLabel}>{kpi.label}</p>
            <p className={styles.kpiValue}>{kpi.value}</p>
            <p className={styles.kpiDelta}>{kpi.delta} vs last week</p>
          </div>
        ))}
      </div>

      <div className={styles.grid}>
        <Card title="Revenue Trend" subtitle="Monthly revenue & target comparisons">
          <BarChart data={revenueData} height={200} />
        </Card>
        <Card title="Conversion Rate" subtitle="Monthly conversion %">
          <LineChart data={conversionData} height={200} color="var(--color-success)" />
        </Card>
        <Card title="Weekly Traffic" subtitle="Unique visitors per day">
          <LineChart data={trafficData} height={200} color="var(--color-info)" />
        </Card>
        <Card title="Bounce Rate" subtitle="Daily bounce rate %">
          <BarChart data={bounceData} height={200} />
        </Card>
      </div>
    </div>
  );
}
