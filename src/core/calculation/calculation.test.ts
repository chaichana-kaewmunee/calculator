import { describe, expect, it } from "vitest";
import { CalculationError } from "./errors";
import { formatResult } from "./formatter";
import { calculate } from "./index";
import { tokenize } from "./lexer";
import { CalculationMemory } from "./memory";
import { parse } from "./parser";

describe("calculation engine", () => {
  it.each([
    ["2 + 3", "5"],
    ["2 + 3 * 4", "14"],
    ["(2 + 3) * 4", "20"],
    ["10 / 4", "2.5"],
    ["0.1 + 0.2", "0.3"],
    ["-5 + 2", "-3"],
    ["-(2 + 3) * 4", "-20"],
    ["((2 + 3) * (4 - 1))", "15"],
    ["2 ^ 3 ^ 2", "512"],
    ["-2 ^ 2", "-4"],
    ["sqrt(81)", "9"],
    ["10 mod 4", "2"],
    ["50%", "0.5"],
  ])("calculates %s", (expression, expected) => {
    expect(calculate(expression).formatted).toBe(expected);
  });

  it("rounds to 12 significant digits", () => {
    expect(calculate("1 / 3").formatted).toBe("0.333333333333");
  });

  it("formats small and large finite values", () => {
    expect(formatResult(1e-10)).toBe("1e-10");
    expect(formatResult(1e13)).toBe("1e13");
    expect(calculate("1e-20").formatted).toBe("1e-20");
    expect(calculate("1e12").formatted).toBe("1e12");
  });

  it("throws division-by-zero error", () => {
    expect(() => calculate("10 / 0")).toThrowError(
      expect.objectContaining({ code: "DIVISION_BY_ZERO" }),
    );
  });

  it("throws modulo-by-zero error", () => {
    expect(() => calculate("10 mod 0")).toThrowError(
      expect.objectContaining({ code: "MODULO_BY_ZERO" }),
    );
  });

  it("throws negative-square-root error", () => {
    expect(() => calculate("sqrt(-1)")).toThrowError(
      expect.objectContaining({ code: "NEGATIVE_SQUARE_ROOT" }),
    );
  });

  it.each(["", "2 +", "(2 + 3", "2 + * 3", "2..3", "hello"])(
    "rejects invalid expression %s",
    (expression) => {
      expect(() => calculate(expression)).toThrow(CalculationError);
    },
  );

  it("rejects invalid tokens", () => {
    expect(() => tokenize("2 & 3")).toThrowError(
      expect.objectContaining({ code: "INVALID_TOKEN" }),
    );
  });

  it("rejects overflow", () => {
    expect(() => calculate("1e308 * 10")).toThrowError(
      expect.objectContaining({ code: "OVERFLOW" }),
    );
  });

  it("supports memory operations", () => {
    const memory = new CalculationMemory();
    memory.store(10);
    memory.add(5);
    memory.subtract(3);
    expect(memory.recall()).toBe(12);
    memory.clear();
    expect(memory.recall()).toBe(0);
  });
});

describe("lexer and parser", () => {
  it("tokenizes numbers, operators, modulo and square root", () => {
    expect(tokenize("sqrt(10) mod 3").map((token) => token.type)).toEqual([
      "IDENTIFIER",
      "LPAREN",
      "NUMBER",
      "RPAREN",
      "MOD",
      "NUMBER",
      "EOF",
    ]);
  });

  it("builds an AST for precedence", () => {
    const ast = parse(tokenize("2 + 3 * 4"));
    expect(ast).toMatchObject({
      type: "binary",
      operator: "+",
      left: { type: "number", value: 2 },
      right: {
        type: "binary",
        operator: "*",
        left: { type: "number", value: 3 },
        right: { type: "number", value: 4 },
      },
    });
  });

  it("evaluator does not execute JavaScript", () => {
    expect(() => calculate("window.alert(1)")).toThrow(CalculationError);
  });
});
