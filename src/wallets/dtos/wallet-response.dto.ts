import { Transaction } from '../interfaces/transaction.interface';
import { centsToUsd } from '../utils/money.util';

export class WalletResponseDto {
  id: string;
  currency: 'USD';
  balance: number; // Public-facing balance in USD (decimal)
  
  balanceCents?: number; // Internals: cents
  transactions: Transaction[];

  constructor(partial: Partial<WalletResponseDto>) {
    if (partial.balance !== undefined && typeof partial.balance === 'number') {
      // convert to major unit (USD in this case)
      this.balanceCents = partial.balance;
      this.balance = centsToUsd(partial.balance);
    }
    Object.assign(this, partial);
  }
}
