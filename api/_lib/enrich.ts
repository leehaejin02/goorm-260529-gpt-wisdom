import type { Enrichment, Lang, Quote } from '../../src/types/quote';
import staticEnrichments from '../data/enrichments/index.json';

const memoryCache = new Map<string, Enrichment>();

function cacheKey(quoteId: string): string {
  return quoteId;
}

export function getCachedEnrichment(quoteId: string): Enrichment | null {
  if (memoryCache.has(quoteId)) {
    return memoryCache.get(quoteId)!;
  }

  const staticEntry = (staticEnrichments as Record<string, Enrichment>)[quoteId];
  if (staticEntry) {
    memoryCache.set(quoteId, staticEntry);
    return staticEntry;
  }

  return null;
}

export function setCachedEnrichment(enrichment: Enrichment): void {
  memoryCache.set(cacheKey(enrichment.quoteId), enrichment);
}

export function buildEnrichmentPrompt(quote: Quote): string {
  return `You are a historian of artificial intelligence. Given this VERIFIED quote, generate contextual insights in Korean (ko), English (en), and Japanese (ja).

RULES:
- Do NOT modify, invent, or paraphrase the original quote.
- Do NOT create new quotes.
- Each language should be written naturally for native readers, not literal translation.
- Keep context and modernInsight to 2-3 sentences each.
- Summary must be exactly one impactful sentence.

Quote ID: ${quote.id}
Author: ${quote.author}
Year: ${quote.year}
Fields: ${quote.field.join(', ')}
Original quote: "${quote.quote}"
Source: ${quote.source}

Respond with ONLY valid JSON in this exact shape:
{
  "languages": {
    "ko": { "context": "...", "modernInsight": "...", "summary": "..." },
    "en": { "context": "...", "modernInsight": "...", "summary": "..." },
    "ja": { "context": "...", "modernInsight": "...", "summary": "..." }
  }
}`;
}

export async function generateEnrichment(quote: Quote): Promise<Enrichment> {
  const apiKey = process.env.OPENAI_API_KEY;
  if (!apiKey) {
    throw new Error('OPENAI_API_KEY is not configured');
  }

  const { default: OpenAI } = await import('openai');
  const openai = new OpenAI({ apiKey });
  const model = process.env.OPENAI_MODEL ?? 'gpt-4o-mini';

  const response = await openai.chat.completions.create({
    model,
    messages: [
      {
        role: 'system',
        content:
          'You provide accurate historical context for verified AI/ML quotes. Output JSON only.',
      },
      { role: 'user', content: buildEnrichmentPrompt(quote) },
    ],
    response_format: { type: 'json_object' },
    temperature: 0.7,
  });

  const content = response.choices[0]?.message?.content;
  if (!content) throw new Error('Empty response from OpenAI');

  const parsed = JSON.parse(content) as {
    languages: Record<Lang, Enrichment['languages'][Lang]>;
  };

  const enrichment: Enrichment = {
    quoteId: quote.id,
    languages: parsed.languages,
    cachedAt: new Date().toISOString(),
  };

  setCachedEnrichment(enrichment);
  return enrichment;
}

export function getEnrichmentForLang(
  enrichment: Enrichment,
  lang: Lang,
): Enrichment['languages'][Lang] {
  return enrichment.languages[lang];
}

export function buildFallbackEnrichment(quote: Quote): Enrichment {
  const fields = quote.field.join(', ');
  const languages: Record<Lang, Enrichment['languages'][Lang]> = {
    ko: {
      context: `${quote.year}년 ${quote.author}은(는) AI·${fields} 분야에서 이 발언을 남겼습니다. 출처: ${quote.source}`,
      modernInsight:
        '생성형 AI 시대에 이 선구자의 통찰은 여전히 유효합니다. GPT API 키가 유효하면 더 풍부한 실시간 해설을 제공합니다.',
      summary: `${quote.author}의 ${quote.year}년 통찰이 오늘의 AI를 이해하는 단서가 됩니다.`,
    },
    en: {
      context: `In ${quote.year}, ${quote.author} made this statement in the field of ${fields}. Source: ${quote.source}`,
      modernInsight:
        'In the generative AI era, this pioneer\'s insight remains relevant. A valid OpenAI API key enables richer live enrichments.',
      summary: `${quote.author}'s ${quote.year} insight helps us understand AI today.`,
    },
    ja: {
      context: `${quote.year}年、${quote.author}は${fields}分野でこの言葉を残しました。出典: ${quote.source}`,
      modernInsight:
        '生成AI時代においても、この先駆者の洞察は今なお重要です。有効なOpenAI APIキーでより豊富な解説を提供できます。',
      summary: `${quote.author}の${quote.year}年の洞察が、今日のAIを理解する手がかりになります。`,
    },
  };

  return {
    quoteId: quote.id,
    languages,
    cachedAt: new Date().toISOString(),
  };
}
