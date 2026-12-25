import { Router } from 'express';
import { z } from 'zod';
import { badRequest } from '../../shared/errors.js';
import { getPriceOverview } from './market.js';

export const steamRouter = Router();

const DEFAULT_CS2_ITEMS = [
  'AK-47 | Redline (Field-Tested)',
  'AK-47 | Slate (Field-Tested)',
  'AWP | Atheris (Field-Tested)',
  'M4A1-S | Cyrex (Factory New)',
  'USP-S | Printstream (Field-Tested)',
  'Desert Eagle | Printstream (Field-Tested)',
  'Glock-18 | Water Elemental (Field-Tested)',
  'AWP | Asiimov (Field-Tested)',
];

// Public Steam market proxy (no Steam API key). Uses Steam priceoverview.
// Note: respects cache to reduce rate-limit risk; still subject to Steam limits.
steamRouter.get('/priceoverview', async (req, res, next) => {
  try {
    const schema = z.object({
      appid: z.coerce.number().int().positive().default(730),
      currency: z.coerce.number().int().positive().default(7), // 7 = BRL
      market_hash_name: z.string().trim().min(1).max(200),
    });
    const parsed = schema.safeParse(req.query);
    if (!parsed.success) throw badRequest('Invalid query', parsed.error.flatten());
    const data = await getPriceOverview({
      appid: parsed.data.appid,
      currency: parsed.data.currency,
      marketHashName: parsed.data.market_hash_name,
    });
    res.json({ source: 'steamcommunity.com/market/priceoverview', ...data });
  } catch (err) { next(err); }
});

// Returns a small curated list with live Steam prices (cached). Good base for homepage/market.
steamRouter.get('/featured', async (req, res, next) => {
  try {
    const schema = z.object({
      appid: z.coerce.number().int().positive().default(730),
      currency: z.coerce.number().int().positive().default(7),
    });
    const parsed = schema.safeParse(req.query);
    if (!parsed.success) throw badRequest('Invalid query', parsed.error.flatten());
    const names = DEFAULT_CS2_ITEMS.slice(0, 8);
    const items = [];
    for (const name of names) {
      try {
        const p = await getPriceOverview({ appid: parsed.data.appid, currency: parsed.data.currency, marketHashName: name });
        items.push(p);
      } catch (e) {
        items.push({ success: false, appid: parsed.data.appid, currency: parsed.data.currency, market_hash_name: name, fetchedAt: new Date().toISOString(), cached: false, error: (e as Error).message });
      }
    }
    res.json({ source: 'steamcommunity.com/market/priceoverview', appid: parsed.data.appid, currency: parsed.data.currency, count: items.length, items });
  } catch (err) { next(err); }
});
