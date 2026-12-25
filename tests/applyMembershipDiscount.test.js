import { describe, it, expect } from "vitest";
import { applyMembershipDiscount } from "../src/functions/applyMembershipDiscount.js";

describe("applyMembershipDiscount", () => {
  it("applies the gold membership discount to the original price", () => {
    expect(applyMembershipDiscount(100, "gold")).toBe(90);
  });
});
