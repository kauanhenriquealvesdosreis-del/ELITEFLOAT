import { Router } from 'express';
import { z } from 'zod';
import { calculateFee } from '../wallet/fee.js';
import { badRequest, notFound } from '../../shared/errors.js';

export const marketplaceRouter = Router();

marketplaceRouter.get('/listings', (req, res) => {
  const schema = z.object({
    q: z.string().optional(),
    category: z.string().optional(),
    minPriceCents: z.coerce.number().int().nonnegative().optional(),
    maxPriceCents: z.coerce.number().int().nonnegative().optional(),
    sort: z.enum(['relevance', 'price_asc', 'price_desc', 'float_asc', 'float_desc']).optional(),
    status: z.enum(['ACTIVE', 'UNAVAILABLE', 'ALL']).optional(),
  });
  const parsed = schema.safeParse(req.query);
  if (!parsed.success) throw badRequest('Invalid query', parsed.error.flatten());
  const { q, category, minPriceCents, maxPriceCents, sort, status } = parsed.data;

  res.json({
    source: 'NONE',
    count: 0,
    items: [],
    note: 'Real listings require authenticated DB-backed data (pendente). Use /api/steam/featured for real Steam market prices.',
  });
});

marketplaceRouter.get('/listings/:id', (_req, res) => {
  throw notFound('Real listings require authenticated DB-backed data (pendente).');
});

marketplaceRouter.get('/fee', (req, res) => {
  const schema = z.object({ grossCents: z.coerce.number().int().nonnegative() });
  const parsed = schema.safeParse(req.query);
  if (!parsed.success) throw badRequest('Invalid query', parsed.error.flatten());
  res.json({ ...calculateFee(parsed.data.grossCents), policy: '95% seller / 5% platform', authoritative: false, note: 'Calculation endpoint for preview; authoritative fee is recorded by backend ledger at transaction time.' });
});

// Real listing creation requires authenticated DB-backed data (pendente). Endpoint removed to avoid demo simulation.
