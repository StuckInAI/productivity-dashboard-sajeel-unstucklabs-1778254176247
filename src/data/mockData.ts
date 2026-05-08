import type { StatCard, User, ActivityItem, ChartDataPoint } from '@/types';

export const statCards: StatCard[] = [
  {
    id: '1',
    label: 'Total Revenue',
    value: '$84,254',
    change: 12.5,
    changeLabel: '+$9,400 vs last month',
    color: 'primary',
  },
  {
    id: '2',
    label: 'Active Users',
    value: '24,871',
    change: 8.2,
    changeLabel: '+1,876 vs last month',
    color: 'success',
  },
  {
    id: '3',
    label: 'New Orders',
    value: '3,492',
    change: -3.1,
    changeLabel: '-112 vs last month',
    color: 'warning',
  },
  {
    id: '4',
    label: 'Churn Rate',
    value: '2.4%',
    change: -0.8,
    changeLabel: '-0.3% vs last month',
    color: 'danger',
  },
];

export const revenueData: ChartDataPoint[] = [
  { label: 'Jan', value: 42000, secondary: 31000 },
  { label: 'Feb', value: 55000, secondary: 40000 },
  { label: 'Mar', value: 48000, secondary: 38000 },
  { label: 'Apr', value: 61000, secondary: 45000 },
  { label: 'May', value: 74000, secondary: 52000 },
  { label: 'Jun', value: 68000, secondary: 50000 },
  { label: 'Jul', value: 84000, secondary: 60000 },
  { label: 'Aug', value: 79000, secondary: 58000 },
];

export const trafficData: ChartDataPoint[] = [
  { label: 'Mon', value: 1200 },
  { label: 'Tue', value: 1900 },
  { label: 'Wed', value: 1500 },
  { label: 'Thu', value: 2200 },
  { label: 'Fri', value: 2600 },
  { label: 'Sat', value: 1800 },
  { label: 'Sun', value: 1100 },
];

export const users: User[] = [
  { id: '1', name: 'Emily Chen', email: 'emily@example.com', role: 'Admin', status: 'active', joinedAt: '2024-01-15', avatar: 'EC' },
  { id: '2', name: 'Marcus Reeves', email: 'marcus@example.com', role: 'Editor', status: 'active', joinedAt: '2024-02-08', avatar: 'MR' },
  { id: '3', name: 'Sophia Turner', email: 'sophia@example.com', role: 'Viewer', status: 'pending', joinedAt: '2024-03-20', avatar: 'ST' },
  { id: '4', name: 'James Park', email: 'james@example.com', role: 'Editor', status: 'inactive', joinedAt: '2023-11-01', avatar: 'JP' },
  { id: '5', name: 'Aisha Musa', email: 'aisha@example.com', role: 'Admin', status: 'active', joinedAt: '2023-09-14', avatar: 'AM' },
  { id: '6', name: 'Carlos Diaz', email: 'carlos@example.com', role: 'Viewer', status: 'active', joinedAt: '2024-04-02', avatar: 'CD' },
];

export const activities: ActivityItem[] = [
  { id: '1', user: 'Emily Chen', action: 'created', target: 'Q3 Sales Report', time: '2 min ago', type: 'create' },
  { id: '2', user: 'Marcus Reeves', action: 'updated', target: 'Product Catalog', time: '14 min ago', type: 'update' },
  { id: '3', user: 'Sophia Turner', action: 'logged in', target: 'the system', time: '31 min ago', type: 'login' },
  { id: '4', user: 'James Park', action: 'deleted', target: 'Draft Newsletter', time: '1 hr ago', type: 'delete' },
  { id: '5', user: 'Aisha Musa', action: 'created', target: 'New Campaign', time: '2 hr ago', type: 'create' },
  { id: '6', user: 'Carlos Diaz', action: 'updated', target: 'User Permissions', time: '4 hr ago', type: 'update' },
];

export const deviceData = [
  { label: 'Desktop', value: 54200, color: 'var(--color-primary)' },
  { label: 'Mobile', value: 31800, color: 'var(--color-info)' },
  { label: 'Tablet', value: 12400, color: 'var(--color-warning)' },
];
