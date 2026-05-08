import { Bell, Search, Sun } from 'lucide-react';
import { useLocation } from 'react-router-dom';
import styles from '@/components/layout/Header.module.css';

const pageTitles: Record<string, string> = {
  '/overview': 'Overview',
  '/analytics': 'Analytics',
  '/users': 'Users',
  '/reports': 'Reports',
  '/settings': 'Settings',
};

export default function Header() {
  const location = useLocation();
  const title = pageTitles[location.pathname] ?? 'Dashboard';

  return (
    <header className={styles.header}>
      <div className={styles.left}>
        <h1 className={styles.title}>{title}</h1>
      </div>
      <div className={styles.right}>
        <div className={styles.searchBox}>
          <Search size={15} className={styles.searchIcon} />
          <input
            className={styles.searchInput}
            placeholder="Search..."
            type="text"
          />
        </div>
        <button className={styles.iconBtn} aria-label="Toggle theme">
          <Sun size={18} />
        </button>
        <button className={styles.iconBtn} aria-label="Notifications">
          <Bell size={18} />
          <span className={styles.badge}>3</span>
        </button>
      </div>
    </header>
  );
}
