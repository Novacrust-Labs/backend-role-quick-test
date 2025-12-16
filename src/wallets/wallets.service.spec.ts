import { WalletsService } from './wallets.service';

describe('WalletsService', () => {
  let service: WalletsService;

  beforeEach(() => {
    service = new WalletsService();
  });

  it('creates a wallet with zero balance', () => {
    const w = service.createWallet('USD');
    expect(w.balance).toBe(0);
    expect(w.currency).toBe('USD');
    expect(w.id).toBeTruthy();
  });

  it('funds and transfers', async () => {
    const a = service.createWallet('USD');
    const b = service.createWallet('USD');
    await service.fundWallet(a.id, 5.0);
    expect(service.getWallet(a.id).balance).toBe(500);

    await service.transfer(a.id, b.id, 2.0);
    expect(service.getWallet(a.id).balance).toBe(300);
    expect(service.getWallet(b.id).balance).toBe(200);
  });

  it('prevents overdraft', async () => {
    const a = service.createWallet('USD');
    const b = service.createWallet('USD');
    await service.fundWallet(a.id, 100);
    await expect(service.transfer(a.id, b.id, 200)).rejects.toThrow();
  });
});
