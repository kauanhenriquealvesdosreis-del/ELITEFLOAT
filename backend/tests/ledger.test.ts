import test from 'node:test';
import assert from 'node:assert/strict';
import { InMemoryLedger } from '../src/modules/wallet/ledger.ts';

const now = '2026-03-25T00:00:00.000Z';

test('append accepts balanced transaction and computes balance', () => {
  const ledger = new InMemoryLedger();
  const result = ledger.append({
    txId: 'tx1',
    idempotencyKey: 'idem-1',
    entries: [
      { id: 'e1', txId: 'tx1', accountId: 'buyer_cash', direction: 'DEBIT', amountCents: 10000, currency: 'BRL', reason: 'purchase', referenceType: 'order', referenceId: 'o1', createdAt: now },
      { id: 'e2', txId: 'tx1', accountId: 'platform_escrow', direction: 'CREDIT', amountCents: 10000, currency: 'BRL', reason: 'purchase', referenceType: 'order', referenceId: 'o1', createdAt: now },
    ],
  });
  assert.deepEqual(result, { txId: 'tx1', duplicate: false });
  assert.equal(ledger.balanceCents('buyer_cash'), -10000);
  assert.equal(ledger.balanceCents('platform_escrow'), 10000);
});

test('append is idempotent by key', () => {
  const ledger = new InMemoryLedger();
  const tx = {
    txId: 'tx1', idempotencyKey: 'idem-1', entries: [
      { id: 'e1', txId: 'tx1', accountId: 'a', direction: 'DEBIT', amountCents: 500, currency: 'BRL' as const, reason: 'x', referenceType: 't', referenceId: '1', createdAt: now },
      { id: 'e2', txId: 'tx1', accountId: 'b', direction: 'CREDIT', amountCents: 500, currency: 'BRL' as const, reason: 'x', referenceType: 't', referenceId: '1', createdAt: now },
    ],
  };
  ledger.append(tx);
  const dup = ledger.append(tx);
  assert.equal(dup.duplicate, true);
  assert.equal(ledger.getAllEntries().length, 2);
});

test('append rejects unbalanced transaction', () => {
  const ledger = new InMemoryLedger();
  assert.throws(() => ledger.append({
    txId: 'tx1', idempotencyKey: 'idem-x', entries: [
      { id: 'e1', txId: 'tx1', accountId: 'a', direction: 'DEBIT', amountCents: 500, currency: 'BRL', reason: 'x', referenceType: 't', referenceId: '1', createdAt: now },
      { id: 'e2', txId: 'tx1', accountId: 'b', direction: 'CREDIT', amountCents: 499, currency: 'BRL', reason: 'x', referenceType: 't', referenceId: '1', createdAt: now },
    ],
  }));
});

test('append rejects non-positive amount', () => {
  const ledger = new InMemoryLedger();
  assert.throws(() => ledger.append({
    txId: 'tx1', idempotencyKey: 'idem-x', entries: [
      { id: 'e1', txId: 'tx1', accountId: 'a', direction: 'DEBIT', amountCents: 0, currency: 'BRL', reason: 'x', referenceType: 't', referenceId: '1', createdAt: now },
      { id: 'e2', txId: 'tx1', accountId: 'b', direction: 'CREDIT', amountCents: 0, currency: 'BRL', reason: 'x', referenceType: 't', referenceId: '1', createdAt: now },
    ],
  }));
});
