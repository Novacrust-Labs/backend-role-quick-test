import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { Wallet } from './entities/wallet.entity';
import { v4 as uuidv4 } from 'uuid';
import { Transaction } from './interfaces/transaction.interface';
import { usdToCents } from './utils/money.util';

class SimpleLock {
  private locks = new Set<string>();

  async acquire(ids: string[]) {
    ids.sort();
    while (ids.some((id) => this.locks.has(id))) {
      // spin-wait briefly
      // eslint-disable-next-line no-await-in-loop
      await new Promise((r) => setTimeout(r, 5));
    }
    ids.forEach((id) => this.locks.add(id));
  }

  release(ids: string[]) {
    ids.forEach((id) => this.locks.delete(id));
  }
}

@Injectable()
export class WalletsService {
  private store = new Map<string, Wallet>();
  private lock = new SimpleLock();

  createWallet(currency: 'USD' = 'USD'): Wallet {
    const id = uuidv4();
    const w = new Wallet(id, currency);
    this.store.set(id, w);
    return w;
  }

  getWallet(id: string): Wallet {
    const w = this.store.get(id);
    if (!w) throw new NotFoundException(`wallet ${id} not found`);
    return w;
  }

  /**
   * Fund wallet with USD decimal amount. Controller and DTOs validate decimals/positivity.
   * This method converts USD -> cents internally and performs integer arithmetic only.
   */
  async fundWallet(id: string, amountUsd: number): Promise<Transaction> {
    if (typeof amountUsd !== 'number' || amountUsd <= 0) throw new BadRequestException('amount must be a positive number');
    const amount = usdToCents(amountUsd);

    await this.lock.acquire([id]);
    try {
      // Check wallet existence
      const w = this.store.get(id); 
      if (!w) throw new NotFoundException(`wallet ${id} not found`);
      w.balance = w.balance + amount;
      const tx: Transaction = { id: uuidv4(), type: 'fund', amount, timestamp: new Date().toISOString(), meta: {} };
      w.transactions.push(tx);
      return tx;
    } finally {
      this.lock.release([id]);
    }
  }

  /**
   * Transfer USD from one wallet to another.
   * Converts to cents
   */
  async transfer(fromId: string, toId: string, amountUsd: number): Promise<Transaction> {
    if (fromId === toId) throw new BadRequestException('Cannot transfer to the same wallet');
    if (typeof amountUsd !== 'number' || amountUsd <= 0) throw new BadRequestException('amount must be a positive number');
    const amount = usdToCents(amountUsd);

    const ids = [fromId, toId];
    await this.lock.acquire(ids);
    try {
      const from = this.store.get(fromId);
      const to = this.store.get(toId);
      if (!from) throw new NotFoundException(`wallet ${fromId} not found`);
      if (!to) throw new NotFoundException(`wallet ${toId} not found`);
      if (from.balance < amount) throw new BadRequestException('insufficient funds');

      from.balance = from.balance - amount;
      to.balance = to.balance + amount;
      
      // Create a transaction record for both wallets
      const tx: Transaction = {
        id: uuidv4(),
        type: 'transfer',
        amount,
        timestamp: new Date().toISOString(),
        meta: { from: fromId, to: toId },
      };

      from.transactions.push(tx);
      to.transactions.push(tx);
      return tx;
    } finally {
      this.lock.release(ids);
    }
  }

  // For read-only purposes
  getWalletDto(id: string) {
    const w = this.getWallet(id);
    return {
      id: w.id,
      currency: w.currency,
      balance: w.balance,
      transactions: w.transactions.slice().reverse(),
    };
  }
}
