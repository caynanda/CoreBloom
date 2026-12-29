import { describe, expect, it } from 'vitest';
import {
  BANNED_INGREDIENTS,
  DAILY_TEMPLATE,
  MEALS,
  SLOT_ALTERNATIVES,
  getMealById,
} from '../src/data/meals.js';
import { buildGroceryList, groceryQuantity } from '../src/lib/grocery.js';
import {
  buildDayPlan,
  calcTargets,
  caloriesFromMacros,
  getDailyTemplate,
  mealContainsBannedIngredient,
  sumDayMacros,
  templateMeals,
} from '../src/lib/nutrition.js';
import { defaultProfile } from '../src/lib/storage.js';

const sampleProfile = {
  age: 35,
  heightCm: 165,
  weightKg: 75,
  sex: 'female',
  activity: 'moderate',
  kneeFriendly: true,
  postpartumCore: true,
  dizzinessCare: true,
  pelvicEase: false,
  equipment: {
    dumbbells: true,
    barbell: true,
    bands: true,
    doorAnchor: true,
    mats: true,
    roller: true,
    kettlebell: false,
  },
  weights: { dumbbellLb: [8, 10, 12], barbellLb: 20 },
  programStartDate: '2026-01-05',
  adultServings: 2,
  littleKidServings: 2,
};

describe('nutrition', () => {
  it('keeps banned ingredients out of every meal and recipe', () => {
    expect(BANNED_INGREDIENTS.length).toBeGreaterThan(0);
    MEALS.forEach((meal) => {
      expect(mealContainsBannedIngredient(meal)).toBe(false);
      const blob = JSON.stringify(meal).toLowerCase();
      BANNED_INGREDIENTS.forEach((banned) => {
        expect(blob).not.toContain(banned.toLowerCase());
      });
    });
  });

  it('matches day totals to the sum of meal macros and 4/4/9 calories', () => {
    const meals = templateMeals();
    const totals = sumDayMacros(meals);
    const protein = meals.reduce((sum, meal) => sum + meal.macros.protein, 0);
    const carbs = meals.reduce((sum, meal) => sum + meal.macros.carbs, 0);
    const fat = meals.reduce((sum, meal) => sum + meal.macros.fat, 0);
    const calories = meals.reduce((sum, meal) => sum + meal.macros.calories, 0);

    expect(totals.protein).toBe(protein);
    expect(totals.carbs).toBe(carbs);
    expect(totals.fat).toBe(fat);
    expect(totals.calories).toBe(calories);

    meals.forEach((meal) => {
      const estimated = caloriesFromMacros(meal.macros);
      expect(Math.abs(meal.macros.calories - estimated)).toBeLessThanOrEqual(2);
    });

    const dayEstimate = caloriesFromMacros(totals);
    expect(Math.abs(totals.calories - dayEstimate)).toBeLessThanOrEqual(8);

    const plan = buildDayPlan();
    expect(plan.totals).toEqual(totals);
    expect(getDailyTemplate().breakfast.id).toBe(DAILY_TEMPLATE.breakfast);
    expect(SLOT_ALTERNATIVES.breakfast.length).toBeGreaterThan(1);
    expect(getMealById(DAILY_TEMPLATE.dinner)).toBeTruthy();
  });

  it('returns sensible calcTargets that respect floors', () => {
    const targets = calcTargets(sampleProfile);
    expect(targets.calories).toBeGreaterThanOrEqual(targets.calorieFloor);
    expect(targets.calories).toBeGreaterThanOrEqual(1400);
    expect(targets.calories).toBeLessThanOrEqual(2400);
    expect(targets.protein).toBeGreaterThanOrEqual(targets.proteinFloor);
    expect(targets.protein).toBeGreaterThanOrEqual(90);
    expect(targets.protein).toBeLessThanOrEqual(200);
    expect(targets.carbs).toBeGreaterThanOrEqual(80);
    expect(targets.fat).toBeGreaterThanOrEqual(40);

    const tiny = calcTargets({
      age: 35,
      heightCm: 150,
      weightKg: 45,
      sex: 'female',
      activity: 'sedentary',
    });
    expect(tiny.calories).toBeGreaterThanOrEqual(tiny.calorieFloor);
    expect(tiny.protein).toBeGreaterThanOrEqual(tiny.proteinFloor);
  });

  it('aggregates grocery quantities for the household', () => {
    const breakfast = getMealById('oatmeal-banana-pb');
    const snack = getMealById('banana-pb');
    const household = {
      adultServings: sampleProfile.adultServings,
      littleKidServings: sampleProfile.littleKidServings,
    };
    const list = buildGroceryList([breakfast, snack], household);
    const factor = 2 + 2 * 0.5;
    expect(groceryQuantity(list, 'banana', 'count')).toBe(2 * factor);
    expect(groceryQuantity(list, 'peanut butter', 'tablespoon')).toBe(2 * factor);
    expect(groceryQuantity(list, 'rolled oats', 'cup')).toBe(0.75 * factor);

    const single = buildGroceryList([breakfast], { adultServings: 1, littleKidServings: 0 });
    expect(groceryQuantity(single, 'rolled oats', 'cup')).toBe(0.75);
  });

  it('scales the daily template toward calorie and protein targets', async () => {
    const { buildScaledDayPlan } = await import('../src/lib/nutrition.js');
    const plan = buildScaledDayPlan({ profile: sampleProfile });
    const targets = calcTargets(sampleProfile);
    expect(Math.abs(plan.totals.calories - targets.calories)).toBeLessThanOrEqual(15);
    expect(Math.abs(plan.totals.protein - targets.protein)).toBeLessThanOrEqual(8);
    expect(plan.meals.dinner.ingredients.find((item) => item.name === 'chicken breast').quantity).toBeLessThanOrEqual(1);
    const topMeal = Math.max(...Object.values(plan.meals).map((meal) => meal.macros.calories));
    expect(topMeal / plan.totals.calories).toBeLessThanOrEqual(0.45);
    const breakfast = plan.meals.breakfast;
    const base = getMealById(breakfast.id);
    const ratios = breakfast.ingredients.map((ingredient, index) => (
      ingredient.quantity / base.ingredients[index].quantity
    ));
    const actual = ratios.reduce((sum, value) => sum + value, 0) / ratios.length;
    expect(breakfast.macros.protein).toBeCloseTo(base.macros.protein * actual, 1);
    expect(breakfast.scale).toBeGreaterThan(0);
    plan.meals.breakfast.ingredients.forEach((ingredient) => {
      expect(ingredient.quantity).toBeGreaterThan(0);
    });
  });

  it('uses generic default profile placeholders', () => {
    const profile = defaultProfile();
    expect(profile.age).toBe(35);
    expect(profile.heightCm).toBe(165);
    expect(profile.weightKg).toBe(75);
    expect(profile.sex).toBe('female');
    expect(profile.kneeFriendly).toBe(true);
    expect(profile.postpartumCore).toBe(true);
  });
});
