export type Lang = 'ko' | 'en' | 'ja';

export type Field = 'ML' | 'DL' | 'RL' | 'GenAI';

export type Era =
  | 'foundations'
  | 'classical-ml'
  | 'deep-learning'
  | 'modern-ai'
  | 'generative-ai';

export interface Quote {
  id: string;
  author: string;
  year: number;
  field: Field[];
  era: Era;
  originalLang: Lang | 'en';
  quote: string;
  source: string;
  verified: boolean;
}

export interface EnrichmentContent {
  context: string;
  modernInsight: string;
  summary: string;
}

export interface Enrichment {
  quoteId: string;
  languages: Record<Lang, EnrichmentContent>;
  cachedAt: string;
}

export interface QuoteWithEnrichment extends Quote {
  enrichment?: EnrichmentContent;
}
