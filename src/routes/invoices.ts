import { Router } from 'express';
import { summariseInvoice } from '../services/llm';

export const invoices = Router();

invoices.get('/', async (_req, res) => {
  res.json({ items: [], total: 0 });
});

invoices.post('/summary', async (req, res) => {
  const lines: string[] = req.body?.lines ?? [];
  res.json({ summary: await summariseInvoice(lines) });
});
