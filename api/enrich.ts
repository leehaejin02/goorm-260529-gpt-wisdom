import type { VercelRequest, VercelResponse } from '@vercel/node';
import { getQuoteById } from './_lib/quotes';
import {
  buildFallbackEnrichment,
  generateEnrichment,
  getCachedEnrichment,
  getEnrichmentForLang,
} from './_lib/enrich';
import type { Lang } from '../src/types/quote';

export default async function handler(req: VercelRequest, res: VercelResponse) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  if (req.method !== 'GET' && req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const quoteId =
    (req.method === 'GET' ? req.query.quoteId : req.body?.quoteId) as string | undefined;
  const lang = (
    req.method === 'GET' ? req.query.lang : req.body?.lang
  ) as Lang | undefined;

  if (!quoteId) {
    return res.status(400).json({ error: 'quoteId is required' });
  }

  const validLangs: Lang[] = ['ko', 'en', 'ja'];
  const selectedLang = lang && validLangs.includes(lang) ? lang : 'en';

  const quote = getQuoteById(quoteId);
  if (!quote) {
    return res.status(404).json({ error: 'Quote not found' });
  }

  let enrichment = getCachedEnrichment(quoteId);
  let fallback = false;

  if (!enrichment) {
    try {
      enrichment = await generateEnrichment(quote);
    } catch (error) {
      console.error('[enrich] GPT unavailable, using fallback:', error);
      enrichment = buildFallbackEnrichment(quote);
      fallback = true;
    }
  }

  const content = getEnrichmentForLang(enrichment, selectedLang);

  return res.status(200).json({
    quoteId,
    lang: selectedLang,
    content,
    cachedAt: enrichment.cachedAt,
    cached: !fallback,
    fallback,
  });
}
