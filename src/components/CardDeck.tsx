import { useState, useCallback } from 'react';
import { AnimatePresence } from 'framer-motion';
import { WisdomCard } from '../components/WisdomCard';
import { useFavorites } from '../hooks/useFavorites';
import { useLang } from '../context/LangContext';
import { uiLabels } from '../i18n/ui';
import type { Quote } from '../types/quote';
import styles from './CardDeck.module.css';

interface CardDeckProps {
  quotes: Quote[];
  initialIndex?: number;
}

export function CardDeck({ quotes, initialIndex = 0 }: CardDeckProps) {
  const [index, setIndex] = useState(initialIndex);
  const { toggle, isFavorite } = useFavorites();
  const { lang } = useLang();
  const labels = uiLabels[lang];

  const current = quotes[index];

  const goNext = useCallback(() => {
    setIndex((i) => (i + 1) % quotes.length);
  }, [quotes.length]);

  const goPrev = useCallback(() => {
    setIndex((i) => (i - 1 + quotes.length) % quotes.length);
  }, [quotes.length]);

  if (!current) {
    return <p className={styles.empty}>No quotes available.</p>;
  }

  return (
    <div className={styles.deck}>
      <p className={styles.hint}>{labels.swipeHint}</p>
      <div className={styles.counter}>
        {index + 1} / {quotes.length}
      </div>
      <AnimatePresence mode="wait">
        <WisdomCard
          key={current.id}
          quote={current}
          isFavorite={isFavorite(current.id)}
          onToggleFavorite={() => toggle(current.id)}
          onSwipe={(dir) => (dir === 'left' ? goNext() : goPrev())}
        />
      </AnimatePresence>
      <div className={styles.navButtons}>
        <button type="button" onClick={goPrev} aria-label="Previous">
          ←
        </button>
        <button type="button" onClick={goNext} aria-label="Next">
          →
        </button>
      </div>
    </div>
  );
}
