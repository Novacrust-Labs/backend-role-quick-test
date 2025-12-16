export type TransactionType = 'fund' | 'transfer';

export interface Transaction {
  id: string;
  type: TransactionType;
  amount: number; // cents(base unit for USD)
  timestamp: string;
  meta?: Record<string, any>;
}
