import { describe, expect, it } from "vitest";
import { calculate } from "./core/calculation";

describe("project foundation", () => {
  it("has Vitest configured", () => {
    expect(true).toBe(true);
  });

  it("is connected to the calculation engine", () => {
    expect(calculate("2 + 3 * 4").formatted).toBe("14");
  });
});
