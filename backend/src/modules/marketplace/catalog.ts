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
export const DEMO_LISTINGS: Listing[] = [
  { id: 'demo-ak-01', name: 'AK-47 | Slate', category: 'Rifles', exterior: 'Field-Tested', floatValue: 0.183421, priceCents: 4290, statTrak: false, souvenir: false, seller: 'demo_seller_a', status: 'ACTIVE', source: 'DEMO' },
  { id: 'demo-awp-01', name: 'AWP | Atheris', category: 'Snipers', exterior: 'Minimal Wear', floatValue: 0.091233, priceCents: 6850, statTrak: true, souvenir: false, seller: 'demo_seller_b', status: 'ACTIVE', source: 'DEMO' },
  { id: 'demo-usp-01', name: 'USP-S | Printstream', category: 'Pistolas', exterior: 'Minimal Wear', floatValue: 0.124501, priceCents: 28900, statTrak: false, souvenir: false, seller: 'demo_seller_a', status: 'ACTIVE', source: 'DEMO' },
  { id: 'demo-m4-01', name: 'M4A1-S | Cyrex', category: 'Rifles', exterior: 'Factory New', floatValue: 0.031102, priceCents: 17500, statTrak: false, souvenir: false, seller: 'demo_seller_c', status: 'ACTIVE', source: 'DEMO' },
  { id: 'demo-glove-01', name: 'Sport Gloves | Nocts', category: 'Luvas', exterior: 'Field-Tested', floatValue: 0.267891, priceCents: 124000, statTrak: false, souvenir: false, seller: 'demo_seller_b', status: 'UNAVAILABLE', source: 'DEMO' },
  { id: 'demo-deagle-01', name: 'Desert Eagle | Trigger Discipline', category: 'Pistolas', exterior: 'Minimal Wear', floatValue: 0.112204, priceCents: 1990, statTrak: true, souvenir: false, seller: 'demo_seller_c', status: 'ACTIVE', source: 'DEMO' },
  { id: 'demo-knife-01', name: '★ Navaja Knife | Doppler', category: 'Facas', exterior: 'Factory New', floatValue: 0.009842, priceCents: 98000, statTrak: false, souvenir: false, seller: 'demo_seller_a', status: 'ACTIVE', source: 'DEMO' },
  { id: 'demo-mp9-01', name: 'MP9 | Hydra', category: 'Outros', exterior: 'Well-Worn', floatValue: 0.401122, priceCents: 3400, statTrak: false, souvenir: false, seller: 'demo_seller_c', status: 'ACTIVE', source: 'DEMO' },
];
