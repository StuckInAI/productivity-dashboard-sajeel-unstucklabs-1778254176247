import { NavLink } from 'react-router-dom';
import {
  LayoutDashboard,
  BarChart3,
  Users,
  FileText,
  Settings,
  Zap,
} from 'lucide-react';
import styles from '@/components/layout/Sidebar.module.css';

type NavEntry = {
  label: string;
  path: string;
  icon: React.ReactNode;
};

const navItems: NavEntry[] = [
  { label: 'Overview', path: '/overview', icon: <LayoutDashboard size={18} /> },
  { label: 'Analytics', path: '/analytics', icon: <BarChart3 size={18} /> },
  { label: 'Users', path: '/users', icon: <Users size={18} /> },
  { label: 'Reports', path: '/reports', icon: <FileText size={18} /> },
  { label: 'Settings', path: '/settings', icon: <Settings size={18} /> },
];

export default function Sidebar() {
  return (
    <aside className={styles.sidebar}>
      <div className={styles.logo}>
        <div className={styles.logoIcon}>
          <Zap size={20} fill="currentColor" />
        </div>
        <span className={styles.logoText}>Pulse</span>
      </div>

      <nav className={styles.nav}>
        <p className={styles.navSection}>MAIN MENU</p>
        {navItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) =>
              isActive ? `${styles.navItem} ${styles.active}` : styles.navItem
            }
          >
            <span className={styles.navIcon}>{item.icon}</span>
            <span>{item.label}</span>
          </NavLink>
        ))}
      </nav>

      <div className={styles.footer}>
        <div className={styles.userCard}>
          <div className={styles.avatar}>AJ</div>
          <div className={styles.userInfo}>
            <p className={styles.userName}>Alex Johnson</p>
            <p className={styles.userRole}>Administrator</p>
          </div>
        </div>
      </div>
    </aside>
  );
}
