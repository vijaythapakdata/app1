import * as React from 'react';
import styles from './Header.module.scss';
// import { IHeaderProps } from './IHeaderProps';
import { IHeaderProps } from './IHeaderProps';

/**
 * Inline SVG fallback logo so the extension works even when no logoUrl is configured.
 * Replace this with your own SVG or use the logoUrl property to point at a hosted image.
 */
const DefaultLogo: React.FC = () => {
  const gradientId = React.useMemo(
    () => `hfGrad-${Math.random().toString(36).substr(2, 9)}`,
    []
  );

  return (
    <svg className={styles.logoSvg} viewBox="0 0 40 40">
      <defs>
        <linearGradient id={gradientId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#4f9cf9" />
          <stop offset="100%" stopColor="#0a4fa3" />
        </linearGradient>
      </defs>
      <rect x="2" y="2" width="36" height="36" rx="8" fill={`url(#${gradientId})`} />
    </svg>
  );
};

const Header: React.FC<IHeaderProps> = (props) => {
  const { companyName, logoUrl, userDisplayName } = props;

  const initials: string = (userDisplayName || 'U')
    .split(' ')
    .map(p => p.charAt(0).toUpperCase())
    .slice(0, 2)
    .join('');

  return (
    <header className={styles.headerRoot} role="banner">
      <div className={styles.inner}>
        <div className={styles.brand}>
          {logoUrl
            ? <img src={logoUrl} alt={`${companyName} logo`} className={styles.logoImg} />
            : <DefaultLogo />
          }
          <div className={styles.brandText}>
            <span className={styles.companyName}>{companyName}</span>
            <span className={styles.tagline}>Intranet Portal</span>
          </div>
        </div>

        <nav className={styles.nav} aria-label="Primary">
          <a href="#" className={styles.navLink}>Home</a>
          <a href="#" className={styles.navLink}>News</a>
          <a href="#" className={styles.navLink}>Departments</a>
          <a href="#" className={styles.navLink}>Tools</a>
          <a href="#" className={styles.navLink}>Help</a>
        </nav>

        <div className={styles.actions}>
          <button className={styles.iconBtn} aria-label="Search" type="button">
            <svg viewBox="0 0 20 20" width="18" height="18" aria-hidden="true">
              <path d="M9 2a7 7 0 1 0 4.39 12.47l3.57 3.57 1.41-1.41-3.57-3.57A7 7 0 0 0 9 2zm0 2a5 5 0 1 1 0 10A5 5 0 0 1 9 4z" fill="currentColor" />
            </svg>
          </button>
          <button className={styles.iconBtn} aria-label="Notifications" type="button">
            <svg viewBox="0 0 20 20" width="18" height="18" aria-hidden="true">
              <path d="M10 2a1 1 0 0 1 1 1v.6a5 5 0 0 1 4 4.9V12l1.6 2.4a1 1 0 0 1-.83 1.6H4.23a1 1 0 0 1-.83-1.6L5 12V8.5a5 5 0 0 1 4-4.9V3a1 1 0 0 1 1-1zm0 16a2 2 0 0 1-2-2h4a2 2 0 0 1-2 2z" fill="currentColor" />
            </svg>
            <span className={styles.badge}>3</span>
          </button>
          <div className={styles.userChip} title={userDisplayName}>
            <span className={styles.avatar}>{initials}</span>
            <span className={styles.userName}>{userDisplayName}</span>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;