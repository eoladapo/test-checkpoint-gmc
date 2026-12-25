export function getAverage(numbers) {
  if (!Array.isArray(numbers) || numbers.length === 0) {
    throw new Error("Cannot calculate the average of an empty array");
  }

  return numbers.reduce((total, number) => total + number, 0) / numbers.length;
}
