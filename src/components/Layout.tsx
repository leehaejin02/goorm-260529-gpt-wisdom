import { Outlet } from 'react-router-dom';
import { LangSwitcher } from './LangSwitcher';
import { BottomNav } from './BottomNav';
import { useLang } from '../context/LangContext';
import { uiLabels } from '../i18n/ui';
import styles from './Layout.module.css';

export function Layout() {
  const { lang } = useLang();
  const labels = uiLabels[lang];

  return (
    <div className={styles.layout}>
      <header className={styles.header}>
        <h1 className={styles.title}>{labels.appName}</h1>
        <LangSwitcher />
      </header>
      <main className={styles.main}>
        <Outlet />
      </main>
      <BottomNav />
    </div>
  );
}
