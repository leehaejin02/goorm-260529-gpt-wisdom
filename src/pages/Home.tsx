import { CardDeck } from '../components/CardDeck';
import { useQuotes } from '../hooks/useQuote';
import styles from './pages.module.css';

export function Home() {
  const { quotes, loading, error } = useQuotes();

  if (loading) return <p className={styles.status}>Loading…</p>;
  if (error) return <p className={styles.error}>{error}</p>;

  return <CardDeck quotes={quotes} />;
}
