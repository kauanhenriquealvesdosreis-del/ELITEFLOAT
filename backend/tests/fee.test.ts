import test from 'node:test';
import assert from 'node:assert/strict';
import { calculateFee } from '../src/modules/wallet/fee.ts';

test('calculateFee splits 95/5 for R$100.00 (10000 cents)', () => {
  const r = calculateFee(10000);
  assert.deepEqual(r, { grossCents: 10000, platformFeeCents: 500, sellerNetCents: 9500, feeBps: 500 });
});

test('calculateFee handles R$50.00', () => {
  const r = calculateFee(5000);
  assert.equal(r.platformFeeCents, 250);
  assert.equal(r.sellerNetCents, 4750);
});

test('calculateFee handles R$250.00', () => {
  const r = calculateFee(25000);
  assert.equal(r.platformFeeCents, 1250);
  assert.equal(r.sellerNetCents, 23750);
});

test('calculateFee handles R$1000.00', () => {
  const r = calculateFee(100000);
  assert.equal(r.platformFeeCents, 5000);
  assert.equal(r.sellerNetCents, 95000);
});

test('calculateFee rounds half-up at cent boundary', () => {
  // 1 cent gross => 5% = 0.05 cent => rounds to 0 with half-up? 1*500+5000=5500; floor(5500/10000)=0
  assert.equal(calculateFee(1).platformFeeCents, 0);
  // 2 cents => 2*500+5000=6000 => 0
  assert.equal(calculateFee(2).platformFeeCents, 0);
  // 10 cents => 10*500+5000=10000 => 1
  assert.equal(calculateFee(10).platformFeeCents, 1);
  // 30 cents => 30*500+5000=20000 => 2
  assert.equal(calculateFee(30).platformFeeCents, 2);
});

test('calculateFee rejects invalid input', () => {
  assert.throws(() => calculateFee(-1));
  assert.throws(() => calculateFee(1.5));
});
