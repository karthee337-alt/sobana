// Principal (P), annual interest rate (%), tenure (months)
export function calculateEMI(principal, annualRate, months) {
  const monthlyRate = annualRate / 100 / 12;
  const numerator = principal * monthlyRate * Math.pow(1 + monthlyRate, months);
  const denominator = Math.pow(1 + monthlyRate, months) - 1;
  return numerator / denominator;
}
