# Calculator

A modern, frontend-only advanced calculator built with React, TypeScript, Vite and Bun.

## Features

- Addition, subtraction, multiplication and division
- Decimal numbers, parentheses and operator precedence
- Negative numbers, percentages and sign toggle
- Power, square root and modulo
- Memory clear, recall, add, subtract and store
- Backspace, clear entry and clear all
- Keyboard and touch/mouse controls
- Calculation history persisted in browser local storage
- Copy result
- Light and dark themes
- English and Thai languages
- Invalid-expression and calculation error feedback

## Calculation behavior

Expressions are processed by a tokenizer, parser and evaluator. The application does not use `eval()`, `new Function()`, `innerHTML` or dynamic JavaScript expression execution.

Decimal results use 12 significant digits. JavaScript IEEE 754 floating-point limits still apply. Very small or very large values may be displayed in scientific notation.

## Requirements

- Bun 1.4 or later
- A modern Chromium, Firefox or Safari browser

## Installation

```bash
bun install
bun run dev
```

The development server is available at the URL printed by Vite.

## Verification

```bash
bun run typecheck
bun run lint
bun run test
bun run build
bun run test:e2e
bun run format:check
```

## Production preview

```bash
bun run build
bun run preview
```

## Supported limitations

- No arbitrary-precision decimal library
- No backend or database
- History is limited to 50 validated records
- Browser storage can be unavailable or corrupted
- Clipboard access may require browser permission
- Dependency vulnerability automation requires a configured Bun scanner or external audit process

## Architecture

- `src/core/calculation`: framework-independent tokenization, parsing, evaluation and formatting
- `src/features/calculator`: calculator state and controls
- `src/features/history`: history state and browser persistence
- `src/features/preferences`: theme and language preferences
- `src/i18n`: English and Thai UI translations
- `src/persistence`: local storage read/write validation
