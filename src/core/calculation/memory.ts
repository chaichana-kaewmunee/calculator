import { CalculationError } from "./errors";

export class CalculationMemory {
  private value = 0;

  clear(): void {
    this.value = 0;
  }

  recall(): number {
    return this.value;
  }

  store(value: number): void {
    if (!Number.isFinite(value)) {
      throw new CalculationError(
        "NON_FINITE",
        "Memory cannot store a non-finite value",
      );
    }
    this.value = value;
  }

  add(value: number): void {
    this.store(this.value + value);
  }

  subtract(value: number): void {
    this.store(this.value - value);
  }
}
