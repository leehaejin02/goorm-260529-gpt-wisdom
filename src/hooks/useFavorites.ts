import { useCallback, useEffect, useState } from 'react';

const STORAGE_KEY = 'pocketwisdom-favorites';

export function useFavorites() {
  const [favorites, setFavorites] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? (JSON.parse(saved) as string[]) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(favorites));
  }, [favorites]);

  const toggle = useCallback((quoteId: string) => {
    setFavorites((prev) =>
      prev.includes(quoteId)
        ? prev.filter((id) => id !== quoteId)
        : [...prev, quoteId],
    );
  }, []);

  const isFavorite = useCallback(
    (quoteId: string) => favorites.includes(quoteId),
    [favorites],
  );

  return { favorites, toggle, isFavorite };
}
