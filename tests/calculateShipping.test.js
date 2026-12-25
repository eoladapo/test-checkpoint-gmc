import { describe, it, expect } from "vitest";
import { calculateShipping } from "../src/functions/calculateShipping.js";

/*
AI prompt used to generate this suite:
"Write Vitest tests for calculateShipping(weight, distance). Cover normal
cases, edge cases, and invalid inputs. The function charges 5 + weight * 2
+ distance * 0.5, requires positive finite weight, and allows zero distance."

Review note:
The first AI draft checked only one invalid-input example and did not check
the exact error for non-finite values. The tests below strengthen that area.
*/

describe("calculateShipping", () => {
  it("calculates shipping for a normal package", () => {
    expect(calculateShipping(2, 10)).toBe(14);
  });

  it("supports the smallest positive weight and zero distance", () => {
    expect(calculateShipping(0.5, 0)).toBe(6);
  });

  it("calculates a heavier package travelling farther", () => {
    expect(calculateShipping(10, 100)).toBe(75);
  });

  it("rejects zero weight", () => {
    expect(() => calculateShipping(0, 10)).toThrow(
      "Weight must be greater than 0 and distance cannot be negative"
    );
  });

  it("rejects negative distance", () => {
    expect(() => calculateShipping(2, -1)).toThrow(
      "Weight must be greater than 0 and distance cannot be negative"
    );
  });

  it("rejects non-numeric inputs", () => {
    expect(() => calculateShipping("2", 10)).toThrow(
      "Weight and distance must be numbers"
    );
  });

  it("rejects Infinity and NaN (stronger test added after reviewing AI output)", () => {
    expect(() => calculateShipping(Infinity, 10)).toThrow(
      "Weight and distance must be finite numbers"
    );
    expect(() => calculateShipping(2, NaN)).toThrow(
      "Weight and distance must be finite numbers"
    );
  });
});
