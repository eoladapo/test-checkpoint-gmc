import { describe, it, expect } from "vitest";
import { applyTax } from "../src/functions/applyTax.js";

describe("applyTax", () => {
  it("adds tax to a normal price", () => {
    expect(applyTax(100, 0.1)).toBe(110);
  });

  it("returns the original price when the tax rate is zero", () => {
    expect(applyTax(100, 0)).toBe(100);
  });
});
