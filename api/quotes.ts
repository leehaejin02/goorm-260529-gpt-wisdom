import type { VercelRequest, VercelResponse } from '@vercel/node';
import { filterQuotes } from './_lib/quotes';
import type { Field } from '../src/types/quote';

export default function handler(req: VercelRequest, res: VercelResponse) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  if (req.method !== 'GET') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const field = req.query.field as Field | undefined;
  const validFields: Field[] = ['ML', 'DL', 'RL', 'GenAI'];
  const filterField = field && validFields.includes(field) ? field : null;

  const quotes = filterQuotes(filterField);
  return res.status(200).json({ quotes, total: quotes.length });
}
