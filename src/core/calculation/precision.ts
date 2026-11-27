export const SIGNIFICANT_DIGITS = 12;

export function roundResult(value: number): number {
  if (Object.is(value, -0)) return 0;
  if (!Number.isFinite(value)) return value;
  return Number(value.toPrecision(SIGNIFICANT_DIGITS));
}
