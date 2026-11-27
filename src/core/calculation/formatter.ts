export function formatResult(value: number): string {
  if (Object.is(value, -0)) return "0";
  if (!Number.isFinite(value)) return "Error";
  if (value === 0) return "0";

  const absolute = Math.abs(value);
  if (absolute >= 1e12 || absolute < 1e-9) {
    return value
      .toExponential()
      .replace(/\.?0+e/, "e")
      .replace("e+", "e");
  }
  return String(value);
}
