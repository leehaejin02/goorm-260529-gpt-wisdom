import type { VercelRequest, VercelResponse } from '@vercel/node';
import { getDailyQuote } from './_lib/quotes';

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

  const date = typeof req.query.date === 'string' ? req.query.date : undefined;
  const quote = getDailyQuote(date);

  return res.status(200).json({
    quote,
    date: date ?? new Date().toISOString().slice(0, 10),
  });
}
