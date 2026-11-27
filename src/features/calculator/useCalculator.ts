import { useCallback, useLayoutEffect, useState } from "react";
import {
  CalculationError,
  CalculationMemory,
  calculate,
} from "../../core/calculation";

const NUMBER_PATTERN = /(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?$/;

export interface CalculatorState {
  expression: string;
  result: string;
  error: string;
  memory: number;
}

export function useCalculator(
  onCalculated?: (expression: string, result: string) => void,
) {
  const [expression, setExpression] = useState("");
  const [result, setResult] = useState("");
  const [error, setError] = useState("");
  const [memory] = useState(() => new CalculationMemory());
  const [memoryValue, setMemoryValue] = useState(0);

  const clearAll = useCallback(() => {
    setExpression("");
    setResult("");
    setError("");
  }, []);

  const replaceExpression = useCallback((value: string) => {
    setExpression(value);
    setResult("");
    setError("");
  }, []);

  const clearEntry = useCallback(() => {
    setExpression((current) => {
      const next = current.replace(
        /(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?$/,
        "",
      );
      return next;
    });
    setResult("");
    setError("");
  }, []);

  const backspace = useCallback(() => {
    setExpression((current) => current.slice(0, -1));
    setResult("");
    setError("");
  }, []);

  const append = useCallback(
    (value: string) => {
      setError("");
      setResult("");
      setExpression((current) => {
        if (result) return value;
        if (!current && ["+", "-", "*", "/", "^", "mod", "%"].includes(value)) {
          return value === "-" ? "-" : "";
        }
        if (value === "." && NUMBER_PATTERN.test(current)) {
          const number = current.match(NUMBER_PATTERN)?.[0] ?? "";
          if (number.includes(".")) return current;
        }
        return current + value;
      });
    },
    [result],
  );

  const insertOperator = useCallback(
    (operator: string) => {
      setError("");
      setResult("");
      setExpression((current) => {
        const base = result || current;
        if (!base) return operator === "-" ? "-" : "";
        const trimmed = base.trimEnd();
        if ("+-*/^%".includes(trimmed.slice(-1)) && operator !== "-") {
          return trimmed.slice(0, -1) + operator;
        }
        return base + (operator === "mod" ? " mod " : ` ${operator} `);
      });
    },
    [result],
  );

  const toggleSign = useCallback(() => {
    setError("");
    setResult("");
    setExpression((current) => {
      const base = result || current;
      if (!base) return "-";
      const match = base.match(NUMBER_PATTERN);
      if (!match) return `-(${base})`;

      const start = base.length - match[0].length;
      const prefix = base.slice(0, start);
      const number = match[0];
      if (/^-\d/.test(number)) {
        return base.slice(0, start) + number.slice(1);
      }
      if (prefix.endsWith("-")) {
        return prefix.slice(0, -1) + number;
      }
      return prefix + "-" + number;
    });
  }, [result]);

  const evaluate = useCallback(() => {
    if (!expression.trim()) return;
    try {
      const calculated = calculate(expression);
      setResult(calculated.formatted);
      setError("");
      onCalculated?.(expression, calculated.formatted);
    } catch (caught) {
      setResult("");
      setError(
        caught instanceof CalculationError
          ? caught.message
          : "Unable to calculate this expression",
      );
    }
  }, [expression, onCalculated]);

  useLayoutEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (/^[0-9.]$/.test(event.key)) {
        append(event.key);
        return;
      }
      if (["+", "-", "*", "/", "^", "%"].includes(event.key)) {
        insertOperator(event.key);
        return;
      }
      if (event.key === "(" || event.key === ")") {
        append(event.key);
        return;
      }
      if (event.key === "Enter" || event.key === "=") {
        event.preventDefault();
        evaluate();
        return;
      }
      if (event.key === "Backspace") backspace();
      if (event.key === "Escape") clearAll();
      if (event.key === "Delete") clearEntry();
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [append, backspace, clearAll, clearEntry, evaluate, insertOperator]);

  const memoryClear = useCallback(() => {
    memory.clear();
    setMemoryValue(memory.recall());
  }, [memory]);

  const memoryRecall = useCallback(() => {
    append(String(memory.recall()));
  }, [append, memory]);

  const memoryStore = useCallback(() => {
    try {
      const value = result
        ? Number(result)
        : expression
          ? calculate(expression).value
          : 0;
      memory.store(value);
      setMemoryValue(memory.recall());
    } catch {
      setError("Cannot store this value");
    }
  }, [expression, memory, result]);

  const memoryAdd = useCallback(() => {
    try {
      const value = result
        ? Number(result)
        : expression
          ? calculate(expression).value
          : 0;
      memory.add(value);
      setMemoryValue(memory.recall());
    } catch {
      setError("Cannot add this value");
    }
  }, [expression, memory, result]);

  const memorySubtract = useCallback(() => {
    try {
      const value = result
        ? Number(result)
        : expression
          ? calculate(expression).value
          : 0;
      memory.subtract(value);
      setMemoryValue(memory.recall());
    } catch {
      setError("Cannot subtract this value");
    }
  }, [expression, memory, result]);

  return {
    expression,
    result,
    error,
    memoryValue,
    append,
    insertOperator,
    toggleSign,
    evaluate,
    clearAll,
    replaceExpression,
    clearEntry,
    backspace,
    memoryClear,
    memoryRecall,
    memoryStore,
    memoryAdd,
    memorySubtract,
  };
}
