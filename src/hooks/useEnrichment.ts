import { useCallback, useEffect, useState } from 'react';
import type { EnrichmentContent, Lang } from '../types/quote';
import { fetchEnrichment } from '../lib/api';

export function useEnrichment(quoteId: string | null, lang: Lang) {
  const [content, setContent] = useState<EnrichmentContent | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(async () => {
    if (!quoteId) return;
    setLoading(true);
    setError(null);
    try {
      const data = await fetchEnrichment(quoteId, lang);
      setContent(data);
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Failed to load');
      setContent(null);
    } finally {
      setLoading(false);
    }
  }, [quoteId, lang]);

  useEffect(() => {
    void load();
  }, [load]);

  return { content, loading, error, retry: load };
}
