import { useState } from 'react';
import { CardDeck } from '../components/CardDeck';
import { FieldFilter } from '../components/FieldFilter';
import { useQuotes } from '../hooks/useQuote';
import type { Field } from '../types/quote';
import styles from './pages.module.css';

export function Explore() {
  const [field, setField] = useState<Field | null>(null);
  const { quotes, loading, error } = useQuotes(field);

  return (
    <div className={styles.explore}>
      <FieldFilter selected={field} onChange={setField} />
      {loading && <p className={styles.status}>Loading…</p>}
      {error && <p className={styles.error}>{error}</p>}
      {!loading && !error && quotes.length > 0 && <CardDeck quotes={quotes} />}
      {!loading && !error && quotes.length === 0 && (
        <p className={styles.status}>No quotes in this category.</p>
      )}
    </div>
  );
}
