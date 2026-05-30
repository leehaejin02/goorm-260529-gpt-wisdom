import { motion } from 'framer-motion';
import { useLang } from '../context/LangContext';
import { uiLabels, fieldLabels } from '../i18n/ui';
import { useEnrichment } from '../hooks/useEnrichment';
import type { Quote } from '../types/quote';
import { ShareButton } from './ShareButton';
import styles from './WisdomCard.module.css';

interface WisdomCardProps {
  quote: Quote;
  isFavorite: boolean;
  onToggleFavorite: () => void;
  onSwipe?: (direction: 'left' | 'right') => void;
}

export function WisdomCard({
  quote,
  isFavorite,
  onToggleFavorite,
  onSwipe,
}: WisdomCardProps) {
  const { lang } = useLang();
  const labels = uiLabels[lang];
  const { content, loading, error, retry } = useEnrichment(quote.id, lang);

  const dragThreshold = 80;

  return (
    <motion.article
      className={styles.card}
      drag="x"
      dragConstraints={{ left: 0, right: 0 }}
      dragElastic={0.2}
      onDragEnd={(_, info) => {
        if (info.offset.x > dragThreshold) onSwipe?.('right');
        else if (info.offset.x < -dragThreshold) onSwipe?.('left');
      }}
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -16 }}
      transition={{ duration: 0.25 }}
    >
      <header className={styles.header}>
        <div>
          <h2 className={styles.author}>
            {quote.author}
            <span className={styles.year}> · {quote.year}</span>
          </h2>
          <div className={styles.tags}>
            {quote.field.map((f) => (
              <span key={f} className={styles.tag}>
                {fieldLabels[lang][f]}
              </span>
            ))}
            {quote.verified && (
              <span className={styles.verified}>{labels.verified}</span>
            )}
          </div>
        </div>
      </header>

      <blockquote className={styles.quote}>&ldquo;{quote.quote}&rdquo;</blockquote>

      <p className={styles.source}>
        {labels.source}: {quote.source}
      </p>

      <div className={styles.enrichment}>
        {loading && <p className={styles.loading}>{labels.loading}</p>}
        {error && (
          <div className={styles.errorBox}>
            <p>{labels.error}</p>
            <button type="button" onClick={() => void retry()}>
              {labels.retry}
            </button>
          </div>
        )}
        {content && !loading && (
          <>
            <section>
              <h3 className={styles.sectionTitle}>{labels.context}</h3>
              <p>{content.context}</p>
            </section>
            <section>
              <h3 className={styles.sectionTitle}>{labels.modernInsight}</h3>
              <p>{content.modernInsight}</p>
            </section>
            <section className={styles.summary}>
              <h3 className={styles.sectionTitle}>{labels.todayInsight}</h3>
              <p>{content.summary}</p>
            </section>
          </>
        )}
      </div>

      <footer className={styles.actions}>
        <button
          type="button"
          className={`${styles.favorite} ${isFavorite ? styles.favorited : ''}`}
          onClick={onToggleFavorite}
          aria-label={labels.favorites}
          aria-pressed={isFavorite}
        >
          <svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true">
            <path
              d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"
              fill={isFavorite ? 'currentColor' : 'none'}
              stroke="currentColor"
              strokeWidth="1.5"
            />
          </svg>
        </button>
        <ShareButton quote={quote} summary={content?.summary} />
      </footer>
    </motion.article>
  );
}
