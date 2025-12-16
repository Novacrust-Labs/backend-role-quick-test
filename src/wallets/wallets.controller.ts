import { Body, Controller, Get, Param, Post } from '@nestjs/common';
import { WalletsService } from './wallets.service';
import { CreateWalletDto } from './dtos/create-wallet.dto';
import { FundWalletDto } from './dtos/fund-wallet.dto';
import { TransferWalletDto } from './dtos/transfer-wallet.dto';
import { WalletResponseDto } from './dtos/wallet-response.dto';

@Controller('wallets')
export class WalletsController {
  constructor(private readonly walletsService: WalletsService) {}

  @Post()
  create(@Body() dto: CreateWalletDto): WalletResponseDto {
    const w = this.walletsService.createWallet(dto.currency ?? 'USD');
    // WalletResponseDto knows how to convert cents to USD for responses
    return new WalletResponseDto(w as any);
  }

  @Post(':id/fund')
  async fund(@Param('id') id: string, @Body() dto: FundWalletDto) {
    const tx = await this.walletsService.fundWallet(id, dto.amount);
    return { transaction: tx };
  }

  @Post('transfer')
  async transfer(@Body() dto: TransferWalletDto) {
    const tx = await this.walletsService.transfer(dto.fromId, dto.toId, dto.amount);
    return { transaction: tx };
  }

  @Get(':id')
  get(@Param('id') id: string) {
    const dto = this.walletsService.getWalletDto(id);

    return new WalletResponseDto(dto as any);
  }
}
