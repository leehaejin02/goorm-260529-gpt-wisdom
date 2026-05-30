import { useCallback, useEffect, useState } from 'react';
import type { Field, Quote } from '../types/quote';
import { fetchQuotes } from '../lib/api';

export function useQuotes(field?: Field | null) {
  const [quotes, setQuotes] = useState<Quote[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await fetchQuotes(field);
      setQuotes(data);
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Failed to load quotes');
    } finally {
      setLoading(false);
    }
  }, [field]);

  useEffect(() => {
    void load();
  }, [load]);

  return { quotes, loading, error, reload: load };
}
