import { describe, it, expect } from "vitest";
import { getAverage } from "../src/functions/getAverage.js";

describe("getAverage", () => {
  it("returns the average of a normal array", () => {
    expect(getAverage([10, 20, 30])).toBe(20);
  });

  it("throws the expected error for an empty array", () => {
    expect(() => getAverage([])).toThrowError(
      "Cannot calculate the average of an empty array"
    );
  });
});
