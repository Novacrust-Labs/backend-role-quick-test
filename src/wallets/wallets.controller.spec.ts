import { Test, TestingModule } from '@nestjs/testing';
import { WalletsController } from './wallets.controller';
import { WalletsService } from './wallets.service';

describe('WalletsController', () => {
  let controller: WalletsController;
  let service: WalletsService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [WalletsController],
      providers: [WalletsService],
    }).compile();

    controller = module.get<WalletsController>(WalletsController);
    service = module.get<WalletsService>(WalletsService);
  });

  it('creates and returns wallet', () => {
    const resp = controller.create({});
    expect(resp.id).toBeDefined();
    expect(resp.balance).toBe(0);
  });

  it('fund via controller with USD decimal and get wallet', async () => {
    const created = controller.create({});
    await controller.fund(created.id, { amount: 5.25 });
    const fetched = controller.get(created.id) as any;
    expect(fetched.balance).toBe(5.25);
    expect(fetched.balanceCents).toBe(525);
  });
});
