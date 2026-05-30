import { useMemo } from 'react';
import { WisdomCard } from '../components/WisdomCard';
import { useFavorites } from '../hooks/useFavorites';
import { useLang } from '../context/LangContext';
import { uiLabels } from '../i18n/ui';
import { localQuotes } from '../lib/api';
import styles from './pages.module.css';

export function Favorites() {
  const { favorites, toggle, isFavorite } = useFavorites();
  const { lang } = useLang();
  const labels = uiLabels[lang];

  const favoriteQuotes = useMemo(
    () => localQuotes.filter((q) => favorites.includes(q.id)),
    [favorites],
  );

  if (favoriteQuotes.length === 0) {
    return <p className={styles.empty}>{labels.noFavorites}</p>;
  }

  return (
    <div className={styles.favorites}>
      {favoriteQuotes.map((quote) => (
        <WisdomCard
          key={quote.id}
          quote={quote}
          isFavorite={isFavorite(quote.id)}
          onToggleFavorite={() => toggle(quote.id)}
        />
      ))}
    </div>
  );
}
