import { z } from 'zod';
import { getSkinImage } from './images.js';

const PRICE_OVERVIEW_URL = 'https://steamcommunity.com/market/priceoverview/';

export interface SteamPriceOverview {
  success: boolean;
  image?: string;
  lowest_price?: string;
  median_price?: string;
  volume?: string;
  currency: number;
  appid: number;
  market_hash_name: string;
  fetchedAt: string;
  cached: boolean;
}

type CacheEntry = { data: Omit<SteamPriceOverview, 'cached'>; expiresAt: number };
const cache = new Map<string, CacheEntry>();
const TTL_MS = 5 * 60 * 1000; // 5 min cache to respect Steam rate limits

function cacheKey(appid: number, currency: number, marketHashName: string) {
  return `${appid}|${currency}|${marketHashName}`;
}

function parseBrlPrice(value?: string): number | null {
  if (!value) return null;
  // Examples: "R$ 145,50" / "R$ 1.234,56"
  const cleaned = value.replace(/\s/g, '').replace('R$', '').replace(/\./g, '').replace(',', '.');
  const n = Number(cleaned);
  return Number.isFinite(n) ? Math.round(n * 100) : null;
}

export async function getPriceOverview(params: { appid: number; currency: number; marketHashName: string }): Promise<SteamPriceOverview & { lowest_price_cents?: number | null; median_price_cents?: number | null }> {
  const schema = z.object({
    appid: z.number().int().positive(),
    currency: z.number().int().positive(),
    marketHashName: z.string().trim().min(1).max(200),
  });
  const p = schema.parse(params);
  const key = cacheKey(p.appid, p.currency, p.marketHashName);
  const now = Date.now();
  const hit = cache.get(key);
  if (hit && hit.expiresAt > now) {
    const image = await getSkinImage(p.marketHashName);
    return { ...hit.data, image: image || hit.data.image, cached: true, lowest_price_cents: parseBrlPrice(hit.data.lowest_price), median_price_cents: parseBrlPrice(hit.data.median_price) };
  }

  const url = new URL(PRICE_OVERVIEW_URL);
  url.searchParams.set('appid', String(p.appid));
  url.searchParams.set('currency', String(p.currency));
  url.searchParams.set('market_hash_name', p.marketHashName);

  const res = await fetch(url, {
    headers: {
      'User-Agent': 'EliteFloat/0.1 (+https://github.com/kauanhenriquealvesdosreis-del/ELITEFLOAT)',
      'Accept': 'application/json,text/plain,*/*',
    },
  });

  if (!res.ok) {
    throw new Error(`Steam priceoverview HTTP ${res.status}`);
  }
  const json = await res.json() as any;
  const data: Omit<SteamPriceOverview, 'cached'> = {
    success: Boolean(json?.success),
    lowest_price: typeof json?.lowest_price === 'string' ? json.lowest_price : undefined,
    median_price: typeof json?.median_price === 'string' ? json.median_price : undefined,
    volume: typeof json?.volume === 'string' ? json.volume : undefined,
    currency: p.currency,
    appid: p.appid,
    market_hash_name: p.marketHashName,
    fetchedAt: new Date().toISOString(),
  };
  cache.set(key, { data, expiresAt: now + TTL_MS });
  const image = await getSkinImage(p.marketHashName);
  return { ...data, image: image || undefined, cached: false, lowest_price_cents: parseBrlPrice(data.lowest_price), median_price_cents: parseBrlPrice(data.median_price) };
}