
export function usdToCents(amount: number): number {
  return Math.round(amount * 100);
}

export function centsToUsd(cents: number): number {
  return Number((cents / 100).toFixed(2));
}
