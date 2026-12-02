export type OrderStatus = 'draft' | 'confirmed' | 'packed' | 'shipped' | 'delivered' | 'cancelled' | 'returned';

export interface FinanceInput {
  subtotal: number;
  discount: number;
  delivery: number;
  verifiedAdvance: number;
  codCollections: number;
  refunds: number;
  status: OrderStatus;
}

/** Deterministic integer-BDT calculations. Production must call this only after server-side validation. */
export function calculateOrderFinance(input: FinanceInput) {
  const values = [input.subtotal, input.discount, input.delivery, input.verifiedAdvance, input.codCollections, input.refunds];
  if (values.some((n) => !Number.isSafeInteger(n) || n < 0)) throw new Error('Amounts must be non-negative integer BDT.');
  if (input.discount > input.subtotal) throw new Error('Discount cannot exceed subtotal.');
  const orderTotal = input.subtotal - input.discount + input.delivery;
  if (input.verifiedAdvance > orderTotal) throw new Error('Verified advance cannot exceed order total.');
  const initialCodDue = Math.max(0, orderTotal - input.verifiedAdvance);
  const outstanding = ['cancelled', 'returned'].includes(input.status)
    ? 0
    : Math.max(0, orderTotal - Math.max(0, input.verifiedAdvance + input.codCollections - input.refunds));
  const refundDue = ['cancelled', 'returned'].includes(input.status)
    ? Math.max(0, input.refunds - input.verifiedAdvance - input.codCollections)
    : 0;
  return { orderTotal, initialCodDue, outstanding, refundDue };
}
