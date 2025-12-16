import { IsNumber, Min, Validate } from 'class-validator';
import { MaxTwoDecimalPlaces } from '../validators/two-decimal.validator';

export class FundWalletDto {
  @IsNumber(
    { maxDecimalPlaces: 2 },
    { message: 'amount must be a number with at most two decimal places' },
  )
  @Min(0.01, { message: 'amount must be a positive number' })
  @Validate(MaxTwoDecimalPlaces)
  amount: number; // USD decimal amount
}
