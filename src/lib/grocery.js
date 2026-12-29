/**
 * Aggregate grocery quantities from meals and household servings.
 */

import { formatGroceryItem } from './portions.js';
import { scaleIngredientsForHousehold } from './householdPortions.js';

function roundQty(value) {
  return Math.round(value * 100) / 100;
}

function itemKey(name, unit) {
  return `${String(name).toLowerCase()}|${unit}`;
}

export function buildGroceryList(meals, household = {}) {
  const totals = new Map();

  (meals || []).forEach((meal) => {
    if (!meal) {
      return;
    }
    scaleIngredientsForHousehold(meal.ingredients, household).forEach((ingredient) => {
      const key = itemKey(ingredient.name, ingredient.unit);
      const current = totals.get(key) || {
        name: ingredient.name,
        unit: ingredient.unit,
        quantity: 0,
      };
      current.quantity += Number(ingredient.quantity || 0);
      totals.set(key, current);
    });
  });

  return Array.from(totals.values())
    .map((item) => ({
      name: item.name,
      unit: item.unit,
      quantity: roundQty(item.quantity),
      display: formatGroceryItem(item),
    }))
    .sort((a, b) => a.name.localeCompare(b.name));
}

export function groceryQuantity(list, name, unit) {
  const found = (list || []).find((item) => {
    const nameMatch = item.name.toLowerCase() === String(name).toLowerCase();
    if (!unit) {
      return nameMatch;
    }
    return nameMatch && item.unit === unit;
  });
  return found ? found.quantity : 0;
}
