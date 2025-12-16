import { IsIn, IsOptional } from 'class-validator';

export class CreateWalletDto {
  @IsOptional()
  @IsIn(['USD'], { message: 'only USD is supported for currency' })
  currency?: 'USD' = 'USD';
}
