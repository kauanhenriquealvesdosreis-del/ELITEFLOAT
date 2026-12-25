// Resolves real CS2 skin image URLs from ByMykel CSGO-API (no API key, CORS-enabled).
// Source: https://raw.githubusercontent.com/ByMykel/CSGO-API
// Cached in memory for 24h.

const BYMYKEL_SKINS_URL = 'https://raw.githubusercontent.com/ByMykel/CSGO-API/main/public/api/en/skins.json';

let imageMap: Map<string, string> | null = null;
let expiresAt = 0;
const TTL_MS = 24 * 60 * 60 * 1000;

async function loadImageMap(): Promise<Map<string, string>> {
  const now = Date.now();
  if (imageMap && expiresAt > now) return imageMap;

  const res = await fetch(BYMYKEL_SKINS_URL, {
    headers: { 'Accept': 'application/json', 'User-Agent': 'EliteFloat/0.1' },
  });
  if (!res.ok) throw new Error(`ByMykel skins HTTP ${res.status}`);
  const data = await res.json() as any[];

  const map = new Map<string, string>();
  for (const skin of data) {
    const name = typeof skin?.name === 'string' ? skin.name : '';
    const image = typeof skin?.image === 'string' ? skin.image : '';
    if (!name || !image) continue;

    const prefixes: string[] = [''];
    if (skin.stattrak) prefixes.push('StatTrak™ ');
    if (skin.souvenir) prefixes.push('Souvenir ');

    const wears: string[] = Array.isArray(skin.wears)
      ? skin.wears.map((w: any) => (typeof w?.name === 'string' ? w.name : '')).filter(Boolean)
      : [];

    for (const prefix of prefixes) {
      for (const wear of wears) {
        const key = `${prefix}${name} (${wear})`;
        if (!map.has(key)) map.set(key, image);
      }
      if (!map.has(`${prefix}${name}`)) map.set(`${prefix}${name}`, image);
    }
  }

  imageMap = map;
  expiresAt = now + TTL_MS;
  return map;
}

export async function getSkinImage(marketHashName: string): Promise<string | null> {
  try {
    const map = await loadImageMap();
    return map.get(marketHashName) || null;
  } catch {
    return null;
  }
}