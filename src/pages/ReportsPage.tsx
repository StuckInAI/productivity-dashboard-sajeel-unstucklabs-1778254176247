import Card from '@/components/ui/Card';
import Badge from '@/components/ui/Badge';
import { FileText, Download, Eye } from 'lucide-react';
import styles from '@/pages/ReportsPage.module.css';

type Report = {
  id: string;
  name: string;
  category: string;
  generated: string;
  size: string;
  status: 'ready' | 'pending' | 'failed';
};

const reports: Report[] = [
  { id: '1', name: 'Q3 Revenue Report', category: 'Finance', generated: '2024-07-31', size: '2.4 MB', status: 'ready' },
  { id: '2', name: 'User Acquisition', category: 'Marketing', generated: '2024-08-01', size: '1.1 MB', status: 'ready' },
  { id: '3', name: 'Monthly KPIs', category: 'Operations', generated: '2024-08-01', size: '0.8 MB', status: 'pending' },
  { id: '4', name: 'Product Performance', category: 'Product', generated: '2024-07-28', size: '3.2 MB', status: 'ready' },
  { id: '5', name: 'Customer Churn Analysis', category: 'Customer Success', generated: '2024-08-02', size: '1.7 MB', status: 'failed' },
  { id: '6', name: 'Infrastructure Cost', category: 'DevOps', generated: '2024-08-02', size: '0.6 MB', status: 'ready' },
];

function reportStatusVariant(status: Report['status']): 'success' | 'warning' | 'danger' {
  if (status === 'ready') return 'success';
  if (status === 'pending') return 'warning';
  return 'danger';
}

export default function ReportsPage() {
  return (
    <div className={styles.page}>
      <div className={styles.summary}>
        <div className={styles.summaryCard}>
          <p className={styles.summaryNum}>6</p>
          <p className={styles.summaryLabel}>Total Reports</p>
        </div>
        <div className={styles.summaryCard}>
          <p className={styles.summaryNum} style={{ color: 'var(--color-success)' }}>4</p>
          <p className={styles.summaryLabel}>Ready</p>
        </div>
        <div className={styles.summaryCard}>
          <p className={styles.summaryNum} style={{ color: 'var(--color-warning)' }}>1</p>
          <p className={styles.summaryLabel}>Pending</p>
        </div>
        <div className={styles.summaryCard}>
          <p className={styles.summaryNum} style={{ color: 'var(--color-danger)' }}>1</p>
          <p className={styles.summaryLabel}>Failed</p>
        </div>
      </div>

      <Card title="All Reports" subtitle="Generated reports and exports">
        <div className={styles.list}>
          {reports.map((report) => (
            <div key={report.id} className={styles.reportItem}>
              <div className={styles.reportIcon}>
                <FileText size={18} color="var(--color-primary-light)" />
              </div>
              <div className={styles.reportInfo}>
                <p className={styles.reportName}>{report.name}</p>
                <p className={styles.reportMeta}>
                  {report.category} · {report.generated} · {report.size}
                </p>
              </div>
              <Badge label={report.status} variant={reportStatusVariant(report.status)} />
              <div className={styles.reportActions}>
                <button className={styles.iconBtn} aria-label="Preview">
                  <Eye size={15} />
                </button>
                <button className={styles.iconBtn} aria-label="Download">
                  <Download size={15} />
                </button>
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}
