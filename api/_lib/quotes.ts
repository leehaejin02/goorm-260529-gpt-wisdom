import type { Quote, Field } from '../../src/types/quote';
import quotesData from '../data/quotes.json';

export const quotes = quotesData as Quote[];

export function getQuoteById(id: string): Quote | undefined {
  return quotes.find((q) => q.id === id);
}

export function filterQuotes(field?: Field | null): Quote[] {
  if (!field) return quotes;
  return quotes.filter((q) => q.field.includes(field));
}

export function getDailyQuote(dateStr?: string): Quote {
  const date = dateStr ?? new Date().toISOString().slice(0, 10);
  let hash = 0;
  for (let i = 0; i < date.length; i++) {
    hash = (hash * 31 + date.charCodeAt(i)) >>> 0;
  }
  const index = hash % quotes.length;
  return quotes[index];
}
