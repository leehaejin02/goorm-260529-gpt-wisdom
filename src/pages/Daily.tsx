import { useEffect, useState } from 'react';
import { WisdomCard } from '../components/WisdomCard';
import { useFavorites } from '../hooks/useFavorites';
import { fetchDailyQuote } from '../lib/api';
import type { Quote } from '../types/quote';
import styles from './pages.module.css';

export function Daily() {
  const [quote, setQuote] = useState<Quote | null>(null);
  const [loading, setLoading] = useState(true);
  const { toggle, isFavorite } = useFavorites();

  useEffect(() => {
    void fetchDailyQuote().then((q) => {
      setQuote(q);
      setLoading(false);
    });
  }, []);

  if (loading) return <p className={styles.status}>Loading…</p>;
  if (!quote) return <p className={styles.error}>No daily quote found.</p>;

  const today = new Date().toLocaleDateString(undefined, {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  return (
    <div className={styles.daily}>
      <p className={styles.date}>{today}</p>
      <WisdomCard
        quote={quote}
        isFavorite={isFavorite(quote.id)}
        onToggleFavorite={() => toggle(quote.id)}
      />
    </div>
  );
}
