// Example pricing rule: base fee + weight charge + distance charge.
export function calculateShipping(weight, distance) {
  if (typeof weight !== "number" || typeof distance !== "number") {
    throw new Error("Weight and distance must be numbers");
  }

  if (!Number.isFinite(weight) || !Number.isFinite(distance)) {
    throw new Error("Weight and distance must be finite numbers");
  }

  if (weight <= 0 || distance < 0) {
    throw new Error("Weight must be greater than 0 and distance cannot be negative");
  }

  return 5 + weight * 2 + distance * 0.5;
}
