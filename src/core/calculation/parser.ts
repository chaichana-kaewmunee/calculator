import { CalculationError } from "./errors";
import type { AstNode, Token } from "./types";

export function parse(tokens: Token[]): AstNode {
  let index = 0;

  const current = () => tokens[index];
  const match = (type: Token["type"]) =>
    current().type === type ? tokens[index++] : undefined;

  const parseExpression = (): AstNode => {
    let node = parseTerm();
    while (current().type === "PLUS" || current().type === "MINUS") {
      const operator = match(current().type)?.value as "+" | "-";
      node = { type: "binary", operator, left: node, right: parseTerm() };
    }
    return node;
  };

  const parseTerm = (): AstNode => {
    let node = parseUnary();
    while (
      current().type === "STAR" ||
      current().type === "SLASH" ||
      current().type === "MOD"
    ) {
      const token = current();
      index++;
      const operator = token.type === "MOD" ? "%" : (token.value as "*" | "/");
      node = { type: "binary", operator, left: node, right: parseUnary() };
    }
    return node;
  };

  const parseUnary = (): AstNode => {
    if (current().type === "PLUS") {
      index++;
      return { type: "unary", operator: "+", operand: parseUnary() };
    }
    if (current().type === "MINUS") {
      index++;
      return { type: "unary", operator: "-", operand: parseUnary() };
    }
    return parsePower();
  };

  const parsePower = (): AstNode => {
    let node = parsePostfix();
    if (match("CARET")) {
      node = { type: "binary", operator: "^", left: node, right: parseUnary() };
    }
    return node;
  };

  const parsePostfix = (): AstNode => {
    let node = parsePrimary();
    while (match("PERCENT")) {
      node = { type: "percent", operand: node };
    }
    return node;
  };

  const parsePrimary = (): AstNode => {
    const number = match("NUMBER");
    if (number) {
      const value = Number(number.value);
      if (!Number.isFinite(value)) {
        throw new CalculationError(
          "INVALID_NUMBER",
          `Invalid number "${number.value}"`,
        );
      }
      return { type: "number", value };
    }

    if (current().type === "IDENTIFIER" && current().value === "sqrt") {
      index++;
      if (!match("LPAREN")) {
        throw new CalculationError(
          "UNEXPECTED_TOKEN",
          'Expected "(" after "sqrt"',
        );
      }
      const operand = parseExpression();
      if (!match("RPAREN")) {
        throw new CalculationError("UNMATCHED_PARENTHESIS", 'Missing ")"');
      }
      return { type: "sqrt", operand };
    }

    if (match("LPAREN")) {
      const node = parseExpression();
      if (!match("RPAREN")) {
        throw new CalculationError("UNMATCHED_PARENTHESIS", 'Missing ")"');
      }
      return node;
    }

    if (current().type === "EOF") {
      throw new CalculationError("EMPTY_EXPRESSION", "Expression is empty");
    }

    throw new CalculationError(
      "UNEXPECTED_TOKEN",
      `Unexpected token "${current().value}" at position ${current().position}`,
    );
  };

  if (tokens.length === 1) {
    throw new CalculationError("EMPTY_EXPRESSION", "Expression is empty");
  }

  const ast = parseExpression();
  if (current().type !== "EOF") {
    throw new CalculationError(
      "UNEXPECTED_TOKEN",
      `Unexpected token "${current().value}" at position ${current().position}`,
    );
  }
  return ast;
}
