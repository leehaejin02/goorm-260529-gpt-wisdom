import type { EnrichmentContent, Field, Lang, Quote } from '../types/quote';
import quotes from '../data/quotes.json';
import staticEnrichments from '../data/enrichments/index.json';

export const localQuotes = quotes as Quote[];

const API_BASE = import.meta.env.VITE_API_BASE ?? '';

async function fetchJson<T>(url: string): Promise<T> {
  const res = await fetch(`${API_BASE}${url}`);
  if (!res.ok) {
    const err = await res.json().catch(() => ({ error: res.statusText }));
    throw new Error((err as { error?: string }).error ?? 'Request failed');
  }
  return res.json() as Promise<T>;
}

export async function fetchQuotes(field?: Field | null): Promise<Quote[]> {
  try {
    const query = field ? `?field=${field}` : '';
    const data = await fetchJson<{ quotes: Quote[] }>(`/api/quotes${query}`);
    return data.quotes;
  } catch {
    if (!field) return localQuotes;
    return localQuotes.filter((q) => q.field.includes(field));
  }
}

export async function fetchDailyQuote(date?: string): Promise<Quote> {
  try {
    const query = date ? `?date=${date}` : '';
    const data = await fetchJson<{ quote: Quote }>(`/api/daily${query}`);
    return data.quote;
  } catch {
    const dateStr = date ?? new Date().toISOString().slice(0, 10);
    let hash = 0;
    for (let i = 0; i < dateStr.length; i++) {
      hash = (hash * 31 + dateStr.charCodeAt(i)) >>> 0;
    }
    return localQuotes[hash % localQuotes.length];
  }
}

export async function fetchEnrichment(
  quoteId: string,
  lang: Lang,
): Promise<EnrichmentContent> {
  try {
    const data = await fetchJson<{ content: EnrichmentContent }>(
      `/api/enrich?quoteId=${encodeURIComponent(quoteId)}&lang=${lang}`,
    );
    return data.content;
  } catch {
    const cached = (staticEnrichments as Record<string, { languages: Record<Lang, EnrichmentContent> }>)[quoteId];
    if (cached?.languages[lang]) {
      return cached.languages[lang];
    }
    return getFallbackEnrichment(lang);
  }
}

function getFallbackEnrichment(lang: Lang): EnrichmentContent {
  const fallbacks: Record<Lang, EnrichmentContent> = {
    ko: {
      context: '이 인용은 AI·머신러닝 역사에서 검증된 기록입니다. GPT API 연결 시 더 풍부한 해설을 제공합니다.',
      modernInsight: '생성형 AI 시대에 이러한 선구자들의 통찰은 더욱 의미 있습니다. Vercel에 OPENAI_API_KEY를 설정하면 실시간 해설을 받을 수 있습니다.',
      summary: '과거의 지혜가 현재의 AI를 이해하는 열쇠다.',
    },
    en: {
      context: 'This is a verified quote from AI/ML history. Connect the GPT API for richer insights.',
      modernInsight: 'In the generative AI era, these pioneers\' words carry even greater weight. Set OPENAI_API_KEY on Vercel for live enrichments.',
      summary: 'Past wisdom is the key to understanding present AI.',
    },
    ja: {
      context: 'この引用はAI・機械学習の歴史における検証済みの記録です。GPT API接続時により豊富な解説を提供します。',
      modernInsight: '生成AI時代において、これらの先駆者の洞察はより大きな意味を持ちます。',
      summary: '過去の知恵が現在のAIを理解する鍵である。',
    },
  };
  return fallbacks[lang];
}
