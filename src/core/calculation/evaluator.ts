import { CalculationError } from "./errors";
import { roundResult } from "./precision";
import type { AstNode } from "./types";

function checked(value: number): number {
  if (!Number.isFinite(value)) {
    throw new CalculationError(
      "OVERFLOW",
      "Result is outside the supported numeric range",
    );
  }
  return roundResult(value);
}

export function evaluate(node: AstNode): number {
  switch (node.type) {
    case "number":
      return checked(node.value);
    case "unary":
      return checked(
        node.operator === "-"
          ? -evaluate(node.operand)
          : evaluate(node.operand),
      );
    case "percent":
      return checked(evaluate(node.operand) / 100);
    case "sqrt": {
      const operand = evaluate(node.operand);
      if (operand < 0) {
        throw new CalculationError(
          "NEGATIVE_SQUARE_ROOT",
          "Square root is not defined for negative numbers",
        );
      }
      return checked(Math.sqrt(operand));
    }
    case "binary": {
      const left = evaluate(node.left);
      const right = evaluate(node.right);

      switch (node.operator) {
        case "+":
          return checked(left + right);
        case "-":
          return checked(left - right);
        case "*":
          return checked(left * right);
        case "/":
          if (right === 0) {
            throw new CalculationError(
              "DIVISION_BY_ZERO",
              "Cannot divide by zero",
            );
          }
          return checked(left / right);
        case "%":
          if (right === 0) {
            throw new CalculationError(
              "MODULO_BY_ZERO",
              "Cannot calculate modulo by zero",
            );
          }
          return checked(left % right);
        case "^":
          if (!Number.isFinite(right)) {
            throw new CalculationError("OVERFLOW", "Invalid exponent");
          }
          return checked(Math.pow(left, right));
      }
    }
  }
}
