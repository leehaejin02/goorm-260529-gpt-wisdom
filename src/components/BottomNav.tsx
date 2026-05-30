import { NavLink } from 'react-router-dom';
import { useLang } from '../context/LangContext';
import { uiLabels } from '../i18n/ui';
import styles from './BottomNav.module.css';

export function BottomNav() {
  const { lang } = useLang();
  const labels = uiLabels[lang];

  return (
    <nav className={styles.nav} aria-label="Main navigation">
      <NavLink to="/" className={({ isActive }) => `${styles.link} ${isActive ? styles.active : ''}`} end>
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M3 9.5L12 3l9 6.5V20a1 1 0 01-1 1H4a1 1 0 01-1-1V9.5z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
        </svg>
        <span>{labels.home}</span>
      </NavLink>
      <NavLink to="/daily" className={({ isActive }) => `${styles.link} ${isActive ? styles.active : ''}`}>
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <rect x="3" y="4" width="18" height="18" rx="2" stroke="currentColor" strokeWidth="2" />
          <path d="M3 10h18M8 2v4M16 2v4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        </svg>
        <span>{labels.daily}</span>
      </NavLink>
      <NavLink to="/explore" className={({ isActive }) => `${styles.link} ${isActive ? styles.active : ''}`}>
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <circle cx="11" cy="11" r="7" stroke="currentColor" strokeWidth="2" />
          <path d="M20 20l-3-3" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        </svg>
        <span>{labels.explore}</span>
      </NavLink>
      <NavLink to="/favorites" className={({ isActive }) => `${styles.link} ${isActive ? styles.active : ''}`}>
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" stroke="currentColor" strokeWidth="2" />
        </svg>
        <span>{labels.favorites}</span>
      </NavLink>
    </nav>
  );
}
