import { IsNumber, Min, IsString, Validate } from 'class-validator';
import { MaxTwoDecimalPlaces } from '../validators/two-decimal.validator';

export class TransferWalletDto {
  @IsString()
  fromId: string;

  @IsString()
  toId: string;

  @IsNumber(
    { maxDecimalPlaces: 2 },
    { message: 'amount must be a number with at most two decimal places' },
  )
  @Min(0.01, { message: 'amount must be a positive number' })
  @Validate(MaxTwoDecimalPlaces)
  amount: number;
}
