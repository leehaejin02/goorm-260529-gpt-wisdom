import type { Field } from '../types/quote';
import { useLang } from '../context/LangContext';
import { uiLabels, fieldLabels } from '../i18n/ui';
import styles from './FieldFilter.module.css';

const FIELDS: Field[] = ['ML', 'DL', 'RL', 'GenAI'];

interface FieldFilterProps {
  selected: Field | null;
  onChange: (field: Field | null) => void;
}

export function FieldFilter({ selected, onChange }: FieldFilterProps) {
  const { lang } = useLang();
  const labels = uiLabels[lang];

  return (
    <div className={styles.filter} role="tablist" aria-label="Field filter">
      <button
        type="button"
        role="tab"
        aria-selected={selected === null}
        className={`${styles.chip} ${selected === null ? styles.active : ''}`}
        onClick={() => onChange(null)}
      >
        {labels.allFields}
      </button>
      {FIELDS.map((field) => (
        <button
          key={field}
          type="button"
          role="tab"
          aria-selected={selected === field}
          className={`${styles.chip} ${selected === field ? styles.active : ''}`}
          onClick={() => onChange(field)}
        >
          {fieldLabels[lang][field]}
        </button>
      ))}
    </div>
  );
}
