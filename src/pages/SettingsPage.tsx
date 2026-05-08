import { useState } from 'react';
import Card from '@/components/ui/Card';
import styles from '@/pages/SettingsPage.module.css';

type ToggleProps = {
  label: string;
  description: string;
  defaultChecked?: boolean;
};

function Toggle({ label, description, defaultChecked = false }: ToggleProps) {
  const [on, setOn] = useState(defaultChecked);
  return (
    <div className={styles.toggleRow}>
      <div>
        <p className={styles.toggleLabel}>{label}</p>
        <p className={styles.toggleDesc}>{description}</p>
      </div>
      <button
        className={`${styles.toggle} ${on ? styles.toggleOn : ''}`}
        onClick={() => setOn((v) => !v)}
        aria-label={label}
      >
        <span className={styles.toggleThumb} />
      </button>
    </div>
  );
}

export default function SettingsPage() {
  return (
    <div className={styles.page}>
      <div className={styles.grid}>
        {/* Profile */}
        <Card title="Profile" subtitle="Manage your personal information">
          <div className={styles.profileRow}>
            <div className={styles.avatarLg}>AJ</div>
            <div>
              <p className={styles.profileName}>Alex Johnson</p>
              <p className={styles.profileEmail}>alex.johnson@example.com</p>
              <button className={styles.changeBtn}>Change Avatar</button>
            </div>
          </div>
          <div className={styles.fields}>
            <div className={styles.field}>
              <label className={styles.fieldLabel}>Full Name</label>
              <input className={styles.input} defaultValue="Alex Johnson" />
            </div>
            <div className={styles.field}>
              <label className={styles.fieldLabel}>Email</label>
              <input className={styles.input} defaultValue="alex.johnson@example.com" />
            </div>
            <div className={styles.field}>
              <label className={styles.fieldLabel}>Job Title</label>
              <input className={styles.input} defaultValue="Administrator" />
            </div>
          </div>
          <button className={styles.saveBtn}>Save Changes</button>
        </Card>

        {/* Notifications */}
        <Card title="Notifications" subtitle="Configure your alert preferences">
          <div className={styles.toggleList}>
            <Toggle label="Email Alerts" description="Receive email notifications for key events" defaultChecked />
            <Toggle label="Push Notifications" description="In-browser push notifications" />
            <Toggle label="Weekly Digest" description="Weekly summary email every Monday" defaultChecked />
            <Toggle label="Security Alerts" description="Immediate alerts for login or access changes" defaultChecked />
          </div>
        </Card>

        {/* Security */}
        <Card title="Security" subtitle="Manage password and two-factor auth">
          <div className={styles.fields}>
            <div className={styles.field}>
              <label className={styles.fieldLabel}>Current Password</label>
              <input className={styles.input} type="password" placeholder="••••••••" />
            </div>
            <div className={styles.field}>
              <label className={styles.fieldLabel}>New Password</label>
              <input className={styles.input} type="password" placeholder="••••••••" />
            </div>
            <div className={styles.field}>
              <label className={styles.fieldLabel}>Confirm Password</label>
              <input className={styles.input} type="password" placeholder="••••••••" />
            </div>
          </div>
          <Toggle label="Two-Factor Authentication" description="Add an extra layer of security to your account" />
          <button className={styles.saveBtn} style={{ marginTop: 16 }}>Update Password</button>
        </Card>

        {/* Appearance */}
        <Card title="Appearance" subtitle="Customize the dashboard look">
          <div className={styles.toggleList}>
            <Toggle label="Compact Mode" description="Reduce spacing for denser information display" />
            <Toggle label="Animations" description="Enable UI transitions and animations" defaultChecked />
            <Toggle label="High Contrast" description="Increase contrast for better accessibility" />
          </div>
          <div className={styles.themeRow}>
            <p className={styles.fieldLabel}>Accent Color</p>
            <div className={styles.swatches}>
              {['#6366f1', '#22c55e', '#3b82f6', '#f59e0b', '#ec4899'].map((color) => (
                <button
                  key={color}
                  className={styles.swatch}
                  style={{ background: color }}
                  aria-label={color}
                />
              ))}
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}
