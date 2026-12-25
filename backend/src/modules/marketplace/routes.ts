import { Router } from 'express';
import { z } from 'zod';
import { DEMO_LISTINGS, type Listing } from './catalog.js';
import { calculateFee } from '../wallet/fee.js';
import { badRequest, notFound } from '../../shared/errors.js';
import { publish } from '../realtime/events.js';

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

  let items = [...DEMO_LISTINGS];
  if (status && status !== 'ALL') items = items.filter((i) => i.status === status);
  if (category) items = items.filter((i) => i.category.toLowerCase() === category.toLowerCase());
  if (typeof minPriceCents === 'number') items = items.filter((i) => i.priceCents >= minPriceCents);
  if (typeof maxPriceCents === 'number') items = items.filter((i) => i.priceCents <= maxPriceCents);
  if (q) {
    const needle = q.toLowerCase();
    items = items.filter((i) => `${i.name} ${i.category} ${i.exterior} ${i.seller}`.toLowerCase().includes(needle));
  }
  switch (sort) {
    case 'price_asc': items.sort((a, b) => a.priceCents - b.priceCents); break;
    case 'price_desc': items.sort((a, b) => b.priceCents - a.priceCents); break;
    case 'float_asc': items.sort((a, b) => a.floatValue - b.floatValue); break;
    case 'float_desc': items.sort((a, b) => b.floatValue - a.floatValue); break;
    default: break;
  }

  res.json({
    source: 'DEMO',
    count: items.length,
    items: items.map((i) => ({ ...i, fee: calculateFee(i.priceCents) })),
  });
});

marketplaceRouter.get('/listings/:id', (req, res) => {
  const item = DEMO_LISTINGS.find((i) => i.id === req.params.id);
  if (!item) throw notFound('Listing not found');
  res.json({ source: 'DEMO', item: { ...item, fee: calculateFee(item.priceCents) } });
});

marketplaceRouter.get('/fee', (req, res) => {
  const schema = z.object({ grossCents: z.coerce.number().int().nonnegative() });
  const parsed = schema.safeParse(req.query);
  if (!parsed.success) throw badRequest('Invalid query', parsed.error.flatten());
  res.json({ ...calculateFee(parsed.data.grossCents), policy: '95% seller / 5% platform', authoritative: false, note: 'Calculation endpoint for preview; authoritative fee is recorded by backend ledger at transaction time.' });
});

// DEMO ONLY: in-memory listing creation (no auth, no Steam validation). For real use, require auth + inventory ownership + DB.
marketplaceRouter.post('/listings', (req, res) => {
  const schema = z.object({
    name: z.string().trim().min(3).max(120),
    category: z.enum(['Rifles', 'Pistolas', 'Snipers', 'Luvas', 'Facas', 'Outros']),
    exterior: z.string().trim().min(2).max(60).default('Field-Tested'),
    floatValue: z.number().min(0).max(1).default(0.15),
    priceCents: z.number().int().positive().max(100_000_000),
    statTrak: z.boolean().default(false),
    souvenir: z.boolean().default(false),
    seller: z.string().trim().min(2).max(40).default('demo_user'),
  });
  const parsed = schema.safeParse(req.body);
  if (!parsed.success) throw badRequest('Invalid listing', parsed.error.flatten());
  const listing: Listing = {
    id: `demo-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    ...parsed.data,
    status: 'ACTIVE',
    source: 'DEMO',
  };
  DEMO_LISTINGS.unshift(listing);
  publish('listing.created', { id: listing.id, name: listing.name, priceCents: listing.priceCents, category: listing.category });
  res.status(201).json({ ok: true, persistent: false, source: 'DEMO_IN_MEMORY', item: { ...listing, fee: calculateFee(listing.priceCents) } });
});
