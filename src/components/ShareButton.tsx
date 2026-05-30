import { useLang } from '../context/LangContext';
import { uiLabels } from '../i18n/ui';
import type { Quote } from '../types/quote';
import styles from './ShareButton.module.css';

interface ShareButtonProps {
  quote: Quote;
  summary?: string;
}

export function ShareButton({ quote, summary }: ShareButtonProps) {
  const { lang } = useLang();
  const labels = uiLabels[lang];

  const handleShare = async () => {
    const text = [
      `"${quote.quote}"`,
      `— ${quote.author} (${quote.year})`,
      summary ? `\n💡 ${summary}` : '',
      `\n${labels.shareText}`,
    ]
      .filter(Boolean)
      .join('\n');

    if (navigator.share) {
      try {
        await navigator.share({
          title: labels.appName,
          text,
          url: window.location.href,
        });
        return;
      } catch {
        /* user cancelled */
      }
    }

    try {
      await navigator.clipboard.writeText(text);
    } catch {
      /* clipboard unavailable */
    }
  };

  return (
    <button
      type="button"
      className={styles.button}
      onClick={() => void handleShare()}
      aria-label={labels.share}
    >
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path
          d="M4 12v7a1 1 0 001 1h14a1 1 0 001-1v-7M16 6l-4-4-4 4M12 2v14"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      <span>{labels.share}</span>
    </button>
  );
}
