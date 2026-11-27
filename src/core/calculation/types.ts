export type TokenType =
  | "NUMBER"
  | "IDENTIFIER"
  | "PLUS"
  | "MINUS"
  | "STAR"
  | "SLASH"
  | "PERCENT"
  | "CARET"
  | "MOD"
  | "LPAREN"
  | "RPAREN"
  | "EOF";

export interface Token {
  type: TokenType;
  value: string;
  position: number;
}

export type BinaryOperator = "+" | "-" | "*" | "/" | "%" | "^";

export type AstNode =
  | { type: "number"; value: number }
  | { type: "unary"; operator: "+" | "-"; operand: AstNode }
  | { type: "binary"; operator: BinaryOperator; left: AstNode; right: AstNode }
  | { type: "percent"; operand: AstNode }
  | { type: "sqrt"; operand: AstNode };
