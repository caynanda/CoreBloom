/**
 * Scale one adult serving into practical household amounts.
 * Little-kid plates use half of one adult serving.
 * Cups and spoons round to quarters. Counts round to whole items.
 */

import { householdServingFactor } from './nutrition.js';

function roundTo(value, step) {
  return Math.round(value / step) * step;
}

export function roundPracticalQuantity(quantity, unit) {
  const qty = Number(quantity) || 0;
  if (qty <= 0) {
    return 0;
  }
  if (unit === 'count') {
    const rounded = Math.round(qty);
    return rounded > 0 ? rounded : 1;
  }
  const rounded = roundTo(qty, 0.25);
  return rounded > 0 ? rounded : 0.25;
}

export function householdFactor(household = {}) {
  return householdServingFactor({
    adultServings: household.adultServings == null ? 1 : household.adultServings,
    littleKidServings: household.littleKidServings == null ? 0 : household.littleKidServings,
    kidScale: household.kidScale,
  });
}

export function scaleIngredientsForHousehold(ingredients, household = {}) {
  const factor = householdFactor(household);
  return (ingredients || []).map((ingredient) => ({
    ...ingredient,
    quantity: roundPracticalQuantity(Number(ingredient.quantity || 0) * factor, ingredient.unit),
  }));
}
