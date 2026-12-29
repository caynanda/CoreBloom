import { describe, expect, it } from 'vitest';
import { COMMON_FOODS } from '../src/data/commonFoods.js';
import {
  buildExtraEntry,
  normalizeFoodLog,
  scaleFoodMacros,
  searchFoods,
  sumFoodEntries,
} from '../src/lib/foodLog.js';

describe('food log', () => {
  it('finds common foods by name or alias', () => {
    const coffee = searchFoods('coffee');
    expect(coffee.some((item) => item.id === 'coffee-black')).toBe(true);
    expect(searchFoods('banana')[0].name).toBe('Banana');
  });

  it('scales portions and keeps legacy entries in the daily total', () => {
    const coffee = COMMON_FOODS.find((item) => item.id === 'coffee-black');
    const extra = buildExtraEntry({ date: '2026-12-29', food: coffee, quantity: 2 });
    expect(extra.calories).toBe(4);

    const legacy = normalizeFoodLog([
      { date: '2026-12-29', mealId: 'oatmeal-banana-pb', name: 'Oatmeal', calories: 400, protein: 20, carbs: 40, fat: 10 },
    ]);
    expect(legacy[0].id).toBeTruthy();
    const totals = sumFoodEntries([...legacy, extra]);
    expect(totals.calories).toBe(404);
    expect(scaleFoodMacros(coffee, 1).calories).toBe(2);
  });
});
