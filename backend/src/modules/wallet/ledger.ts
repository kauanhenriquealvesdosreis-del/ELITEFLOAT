/**
 * Minimal in-memory ledger primitives (foundation).
 * Real persistence must use PostgreSQL transactions (ACID) and append-only rows.
 * This module enforces: no negative amounts, idempotency key, balanced double-entry.
 */
export type EntryDirection = 'DEBIT' | 'CREDIT';

export interface LedgerEntryInput {
  id: string;
  txId: string;
  accountId: string;
  direction: EntryDirection;
  amountCents: number;
  currency: 'BRL';
  reason: string;
  referenceType: string;
  referenceId: string;
  createdAt: string;
}

export interface LedgerTransactionInput {
  txId: string;
  idempotencyKey: string;
  entries: LedgerEntryInput[];
}

export class InMemoryLedger {
  private entries: LedgerEntryInput[] = [];
  private idempotencyKeys = new Map<string, string>(); // key -> txId

  /** Append a balanced transaction. Throws on invalid input or duplicate idempotency key. */
  append(tx: LedgerTransactionInput): { txId: string; duplicate: boolean } {
    const existing = this.idempotencyKeys.get(tx.idempotencyKey);
    if (existing) return { txId: existing, duplicate: true };
    if (!tx.entries.length) throw new Error('Ledger transaction must have entries');
    let debit = 0;
    let credit = 0;
    for (const e of tx.entries) {
      if (!Number.isInteger(e.amountCents) || e.amountCents <= 0) throw new Error('Entry amountCents must be a positive integer');
      if (e.currency !== 'BRL') throw new Error('Only BRL supported in this foundation');
      if (e.txId !== tx.txId) throw new Error('Entry txId mismatch');
      if (e.direction === 'DEBIT') debit += e.amountCents; else credit += e.amountCents;
    }
    if (debit !== credit) throw new Error(`Unbalanced ledger transaction: debit=${debit} credit=${credit}`);
    // Commit
    this.entries.push(...tx.entries);
    this.idempotencyKeys.set(tx.idempotencyKey, tx.txId);
    return { txId: tx.txId, duplicate: false };
  }

  listEntriesByAccount(accountId: string): readonly LedgerEntryInput[] {
    return this.entries.filter((e) => e.accountId === accountId);
  }

  balanceCents(accountId: string): number {
    // Convention: CREDIT increases balance, DEBIT decreases balance.
    let bal = 0;
    for (const e of this.entries) {
      if (e.accountId !== accountId) continue;
      bal += e.direction === 'CREDIT' ? e.amountCents : -e.amountCents;
    }
    return bal;
  }

  getAllEntries(): readonly LedgerEntryInput[] {
    return this.entries;
  }
}
