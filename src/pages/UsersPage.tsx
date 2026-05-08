import { useState } from 'react';
import Badge from '@/components/ui/Badge';
import { users } from '@/data/mockData';
import type { User } from '@/types';
import { Search, UserPlus } from 'lucide-react';
import styles from '@/pages/UsersPage.module.css';

function statusVariant(status: User['status']): 'success' | 'danger' | 'warning' {
  if (status === 'active') return 'success';
  if (status === 'inactive') return 'danger';
  return 'warning';
}

export default function UsersPage() {
  const [search, setSearch] = useState('');

  const filtered = users.filter(
    (u) =>
      u.name.toLowerCase().includes(search.toLowerCase()) ||
      u.email.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className={styles.page}>
      <div className={styles.toolbar}>
        <div className={styles.searchBox}>
          <Search size={15} className={styles.searchIcon} />
          <input
            type="text"
            className={styles.searchInput}
            placeholder="Search users..."
            value={search}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) => setSearch(e.target.value)}
          />
        </div>
        <button className={styles.addBtn}>
          <UserPlus size={16} />
          Add User
        </button>
      </div>

      <div className={styles.tableWrap}>
        <table className={styles.table}>
          <thead>
            <tr>
              <th>User</th>
              <th>Role</th>
              <th>Status</th>
              <th>Joined</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((user) => (
              <tr key={user.id}>
                <td>
                  <div className={styles.userCell}>
                    <div className={styles.avatar}>{user.avatar}</div>
                    <div>
                      <p className={styles.userName}>{user.name}</p>
                      <p className={styles.userEmail}>{user.email}</p>
                    </div>
                  </div>
                </td>
                <td>
                  <span className={styles.role}>{user.role}</span>
                </td>
                <td>
                  <Badge label={user.status} variant={statusVariant(user.status)} />
                </td>
                <td>
                  <span className={styles.date}>{user.joinedAt}</span>
                </td>
                <td>
                  <div className={styles.actions}>
                    <button className={styles.actionBtn}>Edit</button>
                    <button className={`${styles.actionBtn} ${styles.danger}`}>Remove</button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {filtered.length === 0 && (
          <div className={styles.empty}>No users found.</div>
        )}
      </div>
    </div>
  );
}
