/**
 * Commission/fee calculation for EliteFloat.
 * Policy: 95% seller / 5% platform on gross sale price.
 * All money values are represented in integer cents (BRL) to avoid float drift.
 */
export const PLATFORM_FEE_BPS = 500; // 5.00%
export const BPS_DENOMINATOR = 10_000;

export interface FeeBreakdown {
  grossCents: number;
  platformFeeCents: number;
  sellerNetCents: number;
  feeBps: number;
}

export function calculateFee(grossCents: number): FeeBreakdown {
  if (!Number.isInteger(grossCents) || grossCents < 0) {
    throw new Error('grossCents must be a non-negative integer (cents)');
  }
  // Half-up rounding on cents: fee = round(gross * 500 / 10000)
  const platformFeeCents = Math.floor((grossCents * PLATFORM_FEE_BPS + BPS_DENOMINATOR / 2) / BPS_DENOMINATOR);
  const sellerNetCents = grossCents - platformFeeCents;
  return { grossCents, platformFeeCents, sellerNetCents, feeBps: PLATFORM_FEE_BPS };
}

export function formatBrlCents(cents: number): string {
  return (cents / 100).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
}
