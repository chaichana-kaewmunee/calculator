import { CalculationError } from "./errors";
import type { Token, TokenType } from "./types";

export function tokenize(expression: string): Token[] {
  const tokens: Token[] = [];
  let position = 0;

  while (position < expression.length) {
    const char = expression[position];

    if (/\s/.test(char)) {
      position++;
      continue;
    }

    const numberMatch = expression
      .slice(position)
      .match(/^(?:(?:\d+(?:\.\d*)?)|(?:\.\d+))(?:[eE][+-]?\d+)?/);
    if (numberMatch) {
      const value = numberMatch[0];
      tokens.push({ type: "NUMBER", value, position });
      position += value.length;
      continue;
    }

    const identifierMatch = expression.slice(position).match(/^([a-zA-Z]+)/);
    if (identifierMatch) {
      const value = identifierMatch[0];
      const lower = value.toLowerCase();
      const type: TokenType = lower === "mod" ? "MOD" : "IDENTIFIER";
      tokens.push({ type, value: lower, position });
      position += value.length;
      continue;
    }

    const operators: Record<string, TokenType> = {
      "+": "PLUS",
      "-": "MINUS",
      "*": "STAR",
      "/": "SLASH",
      "%": "PERCENT",
      "^": "CARET",
      "(": "LPAREN",
      ")": "RPAREN",
    };
    const type = operators[char];
    if (type) {
      tokens.push({ type, value: char, position });
      position++;
      continue;
    }

    throw new CalculationError(
      "INVALID_TOKEN",
      `Invalid token "${char}" at position ${position}`,
    );
  }

  tokens.push({ type: "EOF", value: "", position });
  return tokens;
}
