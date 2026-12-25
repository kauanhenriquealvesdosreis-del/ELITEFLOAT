export type Category = 'Rifles' | 'Pistolas' | 'Snipers' | 'Luvas' | 'Facas' | 'Outros';
export interface Listing {
  id: string;
  name: string;
  category: Category;
  exterior: string;
  floatValue: number;
  priceCents: number;
  statTrak: boolean;
  souvenir: boolean;
  seller: string;
  status: 'ACTIVE' | 'UNAVAILABLE';
  source: 'DEMO';
}

/**
 * DEMO catalog (server-side, mutable in-memory). Not real Steam inventory, not real listings.
 * Replaced by DB-backed listings when persistence/auth are implemented.
 */
export const DEMO_LISTINGS: Listing[] = [];
