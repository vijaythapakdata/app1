import * as React from 'react';
import styles from './Footer.module.scss';
// import { IFooterProps } from './IFooterProps';
import { IFooterProps } from './IFooterProps';
const Footer: React.FC<IFooterProps> = (props) => {
  const { footerText, companyName } = props;

  return (
    <footer className={styles.footerRoot} role="contentinfo">
      <div className={styles.inner}>
        <div className={styles.col}>
          <h4 className={styles.colTitle}>{companyName}</h4>
          <p className={styles.about}>
            Building a connected, productive workplace through modern intranet experiences.
          </p>
        </div>

        <div className={styles.col}>
          <h4 className={styles.colTitle}>Quick Links</h4>
          <ul className={styles.linkList}>
            <li><a href="#" className={styles.link}>HR Portal</a></li>
            <li><a href="#" className={styles.link}>IT Helpdesk</a></li>
            <li><a href="#" className={styles.link}>Policies</a></li>
            <li><a href="#" className={styles.link}>Directory</a></li>
          </ul>
        </div>

        <div className={styles.col}>
          <h4 className={styles.colTitle}>Resources</h4>
          <ul className={styles.linkList}>
            <li><a href="#" className={styles.link}>Training</a></li>
            <li><a href="#" className={styles.link}>Documents</a></li>
            <li><a href="#" className={styles.link}>News</a></li>
            <li><a href="#" className={styles.link}>Events</a></li>
          </ul>
        </div>

        <div className={styles.col}>
          <h4 className={styles.colTitle}>Contact</h4>
          <ul className={styles.linkList}>
            <li><a href="mailto:support@yourcompany.com" className={styles.link}>support@yourcompany.com</a></li>
            <li><a href="tel:+910000000000" className={styles.link}>+91 000 000 0000</a></li>
          </ul>
          <div className={styles.social}>
            <a href="#" aria-label="LinkedIn" className={styles.socialBtn}>
              <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true">
                <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14zM8.34 18.34v-7.5H5.84v7.5h2.5zM7.09 9.78a1.45 1.45 0 1 0 0-2.9 1.45 1.45 0 0 0 0 2.9zm11.25 8.56v-4.1c0-2.2-1.18-3.22-2.75-3.22-1.27 0-1.84.7-2.16 1.2v-1.03h-2.5c.03.7 0 7.5 0 7.5h2.5v-4.19c0-.22.02-.45.08-.6.18-.45.6-.92 1.3-.92.91 0 1.28.7 1.28 1.71v4z"/>
              </svg>
            </a>
            <a href="#" aria-label="Twitter" className={styles.socialBtn}>
              <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true">
                <path d="M22 5.8a8.5 8.5 0 0 1-2.36.65 4.1 4.1 0 0 0 1.8-2.27 8.2 8.2 0 0 1-2.6 1A4.1 4.1 0 0 0 11.8 9a11.65 11.65 0 0 1-8.45-4.28 4.1 4.1 0 0 0 1.27 5.47A4.07 4.07 0 0 1 2.8 9.7v.05a4.1 4.1 0 0 0 3.29 4.02 4.1 4.1 0 0 1-1.85.07 4.1 4.1 0 0 0 3.83 2.85A8.23 8.23 0 0 1 2 18.4a11.62 11.62 0 0 0 6.29 1.84c7.55 0 11.68-6.25 11.68-11.67v-.53A8.3 8.3 0 0 0 22 5.8z"/>
              </svg>
            </a>
            <a href="#" aria-label="YouTube" className={styles.socialBtn}>
              <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true">
                <path d="M21.6 7.2a2.5 2.5 0 0 0-1.76-1.77C18.25 5 12 5 12 5s-6.25 0-7.84.43A2.5 2.5 0 0 0 2.4 7.2C2 8.8 2 12 2 12s0 3.2.4 4.8a2.5 2.5 0 0 0 1.76 1.77C5.75 19 12 19 12 19s6.25 0 7.84-.43a2.5 2.5 0 0 0 1.76-1.77C22 15.2 22 12 22 12s0-3.2-.4-4.8zM10 15V9l5 3-5 3z"/>
              </svg>
            </a>
          </div>
        </div>
      </div>

      <div className={styles.bottomBar}>
        <span className={styles.copyright}>{footerText}</span>
        <div className={styles.legalLinks}>
          <a href="#" className={styles.legalLink}>Privacy</a>
          <span className={styles.dot}>·</span>
          <a href="#" className={styles.legalLink}>Terms</a>
          <span className={styles.dot}>·</span>
          <a href="#" className={styles.legalLink}>Accessibility</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;