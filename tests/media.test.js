import { existsSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { EXERCISES } from '../src/data/exercises.js';
import { EXERCISE_MEDIA, getExerciseMedia } from '../src/data/exerciseMedia.js';
import { scaleIngredientsForHousehold } from '../src/lib/householdPortions.js';
import { buildGroceryList, groceryQuantity } from '../src/lib/grocery.js';
import { getMealById } from '../src/data/meals.js';

describe('exercise animations', () => {
  it('maps every exercise to a bundled animation from one library', () => {
    EXERCISES.forEach((exercise) => {
      const media = getExerciseMedia(exercise.id);
      expect(media, exercise.id).toBeTruthy();
      expect(existsSync(`public/exercises/${media.mediaId}.webp`), media.mediaId).toBe(true);
      const barbell = getExerciseMedia(exercise.id, { equipment: { barbell: true } });
      expect(existsSync(`public/exercises/${barbell.mediaId}.webp`), barbell.mediaId).toBe(true);
      if (media.match === 'nearest') {
        expect(media.label.length).toBeGreaterThan(2);
      }
    });
    expect(Object.keys(EXERCISE_MEDIA)).toHaveLength(EXERCISES.length);
  });
});

describe('household recipe amounts', () => {
  it('scales recipe amounts and grocery totals together', () => {
    const meal = getMealById('oatmeal-banana-pb');
    const household = { adultServings: 2, littleKidServings: 1 };
    const scaled = scaleIngredientsForHousehold(meal.ingredients, household);
    const oats = scaled.find((item) => item.name === 'rolled oats');
    expect(oats.quantity).toBe(1.25);

    const grocery = buildGroceryList([meal], household);
    expect(groceryQuantity(grocery, 'rolled oats', 'cup')).toBe(oats.quantity);
    expect(groceryQuantity(grocery, 'banana', 'count')).toBe(3);
  });
});
