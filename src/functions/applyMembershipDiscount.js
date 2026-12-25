// AI-generated implementation (intentionally contains a bug for the checkpoint).
export function applyMembershipDiscount(price, membership) {
  const discounts = {
    silver: 0.05,
    gold: 0.10,
    platinum: 0.20
  };

  const discountRate = discounts[membership] || 0;

  // BUG: this adds the discount instead of subtracting it.
  return price + price * discountRate;
}
