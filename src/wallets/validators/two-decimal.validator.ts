import { ValidatorConstraint, ValidatorConstraintInterface, ValidationArguments } from 'class-validator';

@ValidatorConstraint({ name: 'maxTwoDecimalPlaces', async: false })
export class MaxTwoDecimalPlaces implements ValidatorConstraintInterface {
  validate(value: any, _args: ValidationArguments) {
    if (typeof value !== 'number') return false;
    if (!isFinite(value)) return false;
    if (value < 0) return false;
    const cents = Math.round(value * 100);
    return Math.abs(value - cents / 100) < 1e-8;
  }

  defaultMessage(_args: ValidationArguments) {
    return 'amount must be a non-negative number with at most 2 decimal places';
  }
}
