import { describe, expect, it } from 'vitest';
import { calculateOrderFinance } from './finance';

describe('integer BDT order calculations', () => {
  it('calculates total, verified advance and COD due', () => {
    expect(calculateOrderFinance({ subtotal: 2400, discount: 100, delivery: 80, verifiedAdvance: 500, codCollections: 0, refunds: 0, status: 'confirmed' })).toEqual({ orderTotal: 2380, initialCodDue: 1880, outstanding: 1880, refundDue: 0 });
  });
  it('does not count unverified advances and excludes cancelled orders from collection', () => {
    expect(calculateOrderFinance({ subtotal: 1200, discount: 0, delivery: 80, verifiedAdvance: 0, codCollections: 0, refunds: 200, status: 'cancelled' })).toEqual({ orderTotal: 1280, initialCodDue: 1280, outstanding: 0, refundDue: 200 });
  });
  it('rejects invalid discounts and negative amounts', () => {
    expect(() => calculateOrderFinance({ subtotal: 100, discount: 101, delivery: 0, verifiedAdvance: 0, codCollections: 0, refunds: 0, status: 'draft' })).toThrow();
  });
});
