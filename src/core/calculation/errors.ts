export type CalculationErrorCode =
  | "DIVISION_BY_ZERO"
  | "MODULO_BY_ZERO"
  | "NEGATIVE_SQUARE_ROOT"
  | "INVALID_NUMBER"
  | "INVALID_TOKEN"
  | "UNEXPECTED_TOKEN"
  | "UNMATCHED_PARENTHESIS"
  | "EMPTY_EXPRESSION"
  | "OVERFLOW"
  | "NON_FINITE";

export class CalculationError extends Error {
  public readonly code: CalculationErrorCode;

  constructor(code: CalculationErrorCode, message: string) {
    super(message);
    this.name = "CalculationError";
    this.code = code;
  }
}
