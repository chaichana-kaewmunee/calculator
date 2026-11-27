import { CalculationError } from "./errors";
import { evaluate } from "./evaluator";
import { formatResult } from "./formatter";
import { tokenize } from "./lexer";
import { parse } from "./parser";

export { CalculationError } from "./errors";
export { formatResult } from "./formatter";
export { roundResult, SIGNIFICANT_DIGITS } from "./precision";
export { CalculationMemory } from "./memory";
export type { AstNode, Token } from "./types";

export interface CalculationResult {
  expression: string;
  value: number;
  formatted: string;
}

export function calculate(expression: string): CalculationResult {
  const trimmed = expression.trim();
  if (!trimmed) {
    throw new CalculationError("EMPTY_EXPRESSION", "Expression is empty");
  }

  const ast = parse(tokenize(trimmed));
  const value = evaluate(ast);
  return {
    expression: trimmed,
    value,
    formatted: formatResult(value),
  };
}
