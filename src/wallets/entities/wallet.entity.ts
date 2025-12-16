import { Transaction } from '../interfaces/transaction.interface';

export class Wallet {
  id: string; // uuid
  currency: 'USD';
  // balance is stored in minor units (cents)
  balance: number;
  transactions: Transaction[];

  constructor(id: string, currency: 'USD' = 'USD') {
    this.id = id;
    this.currency = currency;
    this.balance = 0;
    this.transactions = [];
  }
}
