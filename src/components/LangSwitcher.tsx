import { useLang, LANG_LABELS } from '../context/LangContext';
import styles from './LangSwitcher.module.css';

export function LangSwitcher() {
  const { lang, cycleLang } = useLang();

  return (
    <button
      type="button"
      className={styles.switcher}
      onClick={cycleLang}
      aria-label={`Language: ${LANG_LABELS[lang]}`}
    >
      {LANG_LABELS[lang]}
    </button>
  );
}
