import { Router } from 'express';
import { z } from 'zod';
import { badRequest } from '../../shared/errors.js';
import { publish } from '../realtime/events.js';

export interface MarketIntent {
  id: string;
  type: 'WANT_TO_BUY' | 'WANT_TO_SELL';
  itemName: string;
  maxPriceCents?: number;
  note?: string;
  createdAt: string;
  source: 'DEMO_IN_MEMORY';
}

/**
 * DEMO in-memory intents (NOT persistent, NOT authenticated).
 * Purpose: allow the UI/server core to demonstrate online request/interest flow.
 * Production must use authenticated DB-backed records + rate limiting + moderation.
 */
const intents: MarketIntent[] = [];
const MAX_INTENTS = 100;

export const intentsRouter = Router();

intentsRouter.get('/intents', (_req, res) => {
  res.json({ source: 'DEMO_IN_MEMORY', persistent: false, count: intents.length, items: intents.slice(0, 50) });
});

intentsRouter.post('/intents', (req, res) => {
  const schema = z.object({
    type: z.enum(['WANT_TO_BUY', 'WANT_TO_SELL']),
    itemName: z.string().trim().min(2).max(120),
    maxPriceCents: z.number().int().positive().max(100_000_000).optional(),
    note: z.string().trim().max(280).optional(),
  });
  const parsed = schema.safeParse(req.body);
  if (!parsed.success) throw badRequest('Invalid intent', parsed.error.flatten());
  const intent: MarketIntent = {
    id: `intent-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
    type: parsed.data.type,
    itemName: parsed.data.itemName,
    maxPriceCents: parsed.data.maxPriceCents,
    note: parsed.data.note,
    createdAt: new Date().toISOString(),
    source: 'DEMO_IN_MEMORY',
  };
  intents.unshift(intent);
  if (intents.length > MAX_INTENTS) intents.length = MAX_INTENTS;
  publish('market.intent', { id: intent.id, type: intent.type, itemName: intent.itemName, maxPriceCents: intent.maxPriceCents ?? null, createdAt: intent.createdAt });
  res.status(201).json({ ok: true, persistent: false, item: intent });
});
