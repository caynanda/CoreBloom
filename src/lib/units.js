/**
 * Display helpers for American customary units.
 * Calorie math still uses centimeters and kilograms internally.
 */

export function cmToFeetInches(cm) {
  const totalInches = Math.max(0, Math.round((Number(cm) || 0) / 2.54));
  return {
    feet: Math.floor(totalInches / 12),
    inches: totalInches % 12,
  };
}

export function feetInchesToCm(feet, inches) {
  const totalInches = (Number(feet) || 0) * 12 + (Number(inches) || 0);
  return Math.round(totalInches * 2.54 * 10) / 10;
}

export function kgToLb(kg) {
  return Math.round((Number(kg) || 0) * 2.20462);
}

export function lbToKg(lb) {
  return Math.round(((Number(lb) || 0) / 2.20462) * 10) / 10;
}
