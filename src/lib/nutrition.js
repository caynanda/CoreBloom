/**
 * Calorie and macro targets, daily meal plans, and macro math.
 */

import {
  BANNED_INGREDIENTS,
  DAILY_TEMPLATE,
  SLOT_ALTERNATIVES,
  getMealById,
  listMeals,
} from '../data/meals.js';

export { BANNED_INGREDIENTS, DAILY_TEMPLATE, SLOT_ALTERNATIVES };

const ACTIVITY_FACTORS = {
  sedentary: 1.2,
  light: 1.375,
  moderate: 1.55,
  active: 1.725,
  very: 1.9,
};

export function caloriesFromMacros({ protein = 0, carbs = 0, fat = 0 } = {}) {
  return 4 * protein + 4 * carbs + 9 * fat;
}

export function mifflinStJeor({ age, heightCm, weightKg, sex }) {
  const base = 10 * Number(weightKg) + 6.25 * Number(heightCm) - 5 * Number(age);
  if (sex === 'male') {
    return base + 5;
  }
  return base - 161;
}

function calorieFloor(sex) {
  if (sex === 'male') {
    return 1600;
  }
  if (sex === 'female') {
    return 1400;
  }
  return 1500;
}

function proteinFloor(weightKg) {
  return Math.max(90, Math.round(1.4 * Number(weightKg)));
}

export function calcTargets(profile = {}) {
  const age = Number(profile.age) || 35;
  const heightCm = Number(profile.heightCm) || 165;
  const weightKg = Number(profile.weightKg) || 75;
  const sex = profile.sex || 'female';
  const activity = profile.activity || 'moderate';
  const bmr = mifflinStJeor({ age, heightCm, weightKg, sex });
  const factor = ACTIVITY_FACTORS[activity] || ACTIVITY_FACTORS.moderate;
  const tdee = bmr * factor;
  const deficitCalories = Math.round(tdee * 0.85);
  const floor = calorieFloor(sex);
  const calories = Math.max(floor, deficitCalories);

  const proteinTarget = Math.round(1.8 * weightKg);
  const protein = Math.max(proteinFloor(weightKg), proteinTarget);

  let fat = Math.round((calories * 0.28) / 9);
  const minFat = Math.max(40, Math.round(0.6 * weightKg));
  fat = Math.max(minFat, fat);

  let carbCalories = calories - protein * 4 - fat * 9;
  if (carbCalories < 80 * 4) {
    fat = Math.max(minFat, Math.round((calories - protein * 4 - 80 * 4) / 9));
    carbCalories = calories - protein * 4 - fat * 9;
  }
  const carbs = Math.max(80, Math.round(carbCalories / 4));

  return {
    bmr: Math.round(bmr),
    tdee: Math.round(tdee),
    calories,
    protein,
    carbs,
    fat,
    calorieFloor: floor,
    proteinFloor: proteinFloor(weightKg),
    deficit: 'moderate',
  };
}

export function emptyMacros() {
  return { calories: 0, protein: 0, carbs: 0, fat: 0 };
}

export function addMacros(a, b) {
  return {
    calories: (a.calories || 0) + (b.calories || 0),
    protein: (a.protein || 0) + (b.protein || 0),
    carbs: (a.carbs || 0) + (b.carbs || 0),
    fat: (a.fat || 0) + (b.fat || 0),
  };
}

export function roundMacro(value) {
  return Math.round((Number(value) || 0) * 10) / 10;
}

export function formatMacro(value) {
  const rounded = roundMacro(value);
  return Number.isInteger(rounded) ? String(rounded) : rounded.toFixed(1);
}

export function scaleMacros(macros, factor) {
  const f = Number(factor) || 0;
  return {
    calories: Math.round((macros.calories || 0) * f),
    protein: roundMacro((macros.protein || 0) * f),
    carbs: roundMacro((macros.carbs || 0) * f),
    fat: roundMacro((macros.fat || 0) * f),
  };
}

export function macrosForMeal(meal, servings = 1) {
  if (!meal) {
    return emptyMacros();
  }
  const source = meal.macros || emptyMacros();
  if (servings === 1) {
    return { ...source };
  }
  return scaleMacros(source, servings);
}

export function sumDayMacros(meals) {
  const total = (meals || []).reduce((sum, meal) => addMacros(sum, meal.macros || meal), emptyMacros());
  return {
    calories: Math.round(total.calories),
    protein: roundMacro(total.protein),
    carbs: roundMacro(total.carbs),
    fat: roundMacro(total.fat),
  };
}

export function getDailyTemplate() {
  return {
    breakfast: getMealById(DAILY_TEMPLATE.breakfast),
    lunch: getMealById(DAILY_TEMPLATE.lunch),
    snack: getMealById(DAILY_TEMPLATE.snack),
    dinner: getMealById(DAILY_TEMPLATE.dinner),
  };
}

export function getSlotAlternatives(slot) {
  const ids = SLOT_ALTERNATIVES[slot] || [];
  return ids.map((id) => getMealById(id)).filter(Boolean);
}

export function templateMeals() {
  const plan = getDailyTemplate();
  return [plan.breakfast, plan.lunch, plan.snack, plan.dinner];
}

export function dayTotalsFromTemplate() {
  return sumDayMacros(templateMeals());
}

export function buildDayPlan({ swaps } = {}) {
  const chosen = { ...DAILY_TEMPLATE, ...(swaps || {}) };
  const meals = {
    breakfast: getMealById(chosen.breakfast),
    lunch: getMealById(chosen.lunch),
    snack: getMealById(chosen.snack),
    dinner: getMealById(chosen.dinner),
  };
  const list = [meals.breakfast, meals.lunch, meals.snack, meals.dinner];
  return {
    meals,
    totals: sumDayMacros(list),
  };
}

function roundPortion(quantity, unit, baseQuantity) {
  const value = Number(quantity) || 0;
  if (unit === 'count') {
    const base = Number(baseQuantity) || 1;
    if (base <= 1) {
      if (value < 0.85) {
        return 0.5;
      }
      if (value < 1.25) {
        return 1;
      }
      if (value < 1.75) {
        return 1.5;
      }
      return Math.max(2, Math.round(value * 2) / 2);
    }
    return Math.max(1, Math.round(value));
  }
  if (unit === 'teaspoon') {
    if (value < 1) {
      return Math.max(0.25, Math.round(value * 4) / 4);
    }
    return Math.max(0.5, Math.round(value * 2) / 2);
  }
  if (unit === 'tablespoon') {
    return Math.max(0.5, Math.round(value * 2) / 2);
  }
  if (unit === 'cup') {
    return Math.max(0.25, Math.round(value * 4) / 4);
  }
  return Math.round(value * 100) / 100;
}

function portionScale(baseMeal, scaledIngredients) {
  const ratios = (baseMeal.ingredients || []).map((ingredient, index) => {
    const next = scaledIngredients[index];
    if (!next || !ingredient.quantity) {
      return null;
    }
    return next.quantity / ingredient.quantity;
  }).filter((value) => Number.isFinite(value) && value > 0);
  if (!ratios.length) {
    return 1;
  }
  return ratios.reduce((sum, value) => sum + value, 0) / ratios.length;
}

export function scaleMeal(meal, factor) {
  if (!meal) {
    return null;
  }
  const scale = Number(factor) || 1;
  const ingredients = (meal.ingredients || []).map((ingredient) => ({
    ...ingredient,
    quantity: roundPortion(ingredient.quantity * scale, ingredient.unit, ingredient.quantity),
  }));
  const actual = portionScale(meal, ingredients);
  return {
    ...meal,
    scale: Math.round(actual * 100) / 100,
    ingredients,
    macros: scaleMacros(meal.macros, actual),
  };
}

function planForFactor(base, factor) {
  const meals = {
    breakfast: scaleMeal(base.meals.breakfast, factor),
    lunch: scaleMeal(base.meals.lunch, factor),
    snack: scaleMeal(base.meals.snack, factor),
    dinner: scaleMeal(base.meals.dinner, factor),
  };
  const list = [meals.breakfast, meals.lunch, meals.snack, meals.dinner];
  return { meals, totals: sumDayMacros(list) };
}

function planScore(totals, targets, meals) {
  const calorieGap = Math.abs(totals.calories - targets.calories);
  const proteinGap = Math.abs(totals.protein - targets.protein);
  const plates = meals
    ? [meals.breakfast, meals.lunch, meals.snack, meals.dinner]
    : [];
  const scales = plates.map((meal) => meal?.scale || 1);
  const mean = scales.length ? scales.reduce((sum, value) => sum + value, 0) / scales.length : 1;
  const imbalance = scales.reduce((sum, value) => sum + Math.abs(value - mean), 0);
  const spread = scales.length ? Math.max(...scales) - Math.min(...scales) : 0;
  const topShare = plates.length
    ? Math.max(...plates.map((meal) => meal.macros.calories)) / Math.max(1, totals.calories)
    : 0;
  const sharePenalty = Math.max(0, topShare - 0.38) * 500;
  const spreadPenalty = Math.max(0, spread - 0.4) * 120;
  return calorieGap * 3 + proteinGap * 4 + imbalance * 18 + sharePenalty + spreadPenalty;
}

function scaleFactors(start, end, step) {
  const factors = [];
  for (let value = start; value <= end + 1e-9; value += step) {
    factors.push(Math.round(value * 100) / 100);
  }
  return factors;
}

function considerPlan(best, meals, targets) {
  const totals = sumDayMacros([meals.breakfast, meals.lunch, meals.snack, meals.dinner]);
  const score = planScore(totals, targets, meals);
  if (!best || score < best.score) {
    return {
      meals,
      totals,
      factor: Math.round((((meals.breakfast.scale || 1) + (meals.lunch.scale || 1) + (meals.snack.scale || 1) + (meals.dinner.scale || 1)) / 4) * 100) / 100,
      score,
    };
  }
  return best;
}

function searchSlots(base, targets, factors, seed) {
  let best = seed;
  factors.forEach((breakfastFactor) => {
    factors.forEach((lunchFactor) => {
      factors.forEach((snackFactor) => {
        factors.forEach((dinnerFactor) => {
          best = considerPlan(best, {
            breakfast: scaleMeal(base.meals.breakfast, breakfastFactor),
            lunch: scaleMeal(base.meals.lunch, lunchFactor),
            snack: scaleMeal(base.meals.snack, snackFactor),
            dinner: scaleMeal(base.meals.dinner, dinnerFactor),
          }, targets);
        });
      });
    });
  });
  return best;
}

export function buildScaledDayPlan({ swaps, profile } = {}) {
  const base = buildDayPlan({ swaps });
  const targets = calcTargets(profile || {});
  let best = null;
  let center = 1;
  scaleFactors(0.6, 1.75, 0.05).forEach((factor) => {
    const next = considerPlan(best, planForFactor(base, factor).meals, targets);
    if (next !== best) {
      best = next;
      center = factor;
    }
  });
  const fineStart = Math.max(0.55, Math.round((center - 0.25) * 20) / 20);
  const fineEnd = Math.min(1.8, Math.round((center + 0.25) * 20) / 20);
  best = searchSlots(base, targets, scaleFactors(fineStart, fineEnd, 0.05), best);

  return {
    meals: best.meals,
    totals: best.totals,
    targets,
    factor: best.factor,
  };
}

export function familyTotals(dayTotals, household = {}) {
  return scaleMacros(dayTotals, householdServingFactor(household));
}

export function mealContainsBannedIngredient(meal) {
  if (!meal) {
    return false;
  }
  const blob = JSON.stringify(meal).toLowerCase();
  return BANNED_INGREDIENTS.some((item) => blob.includes(String(item).toLowerCase()));
}

export function allMealsAvoidBannedIngredients() {
  return listMeals().every((meal) => !mealContainsBannedIngredient(meal));
}

export function householdServingFactor(household = {}) {
  const adults = Number(household.adultServings) || 0;
  const kids = Number(household.littleKidServings) || 0;
  const kidScale = household.kidScale == null ? 0.5 : Number(household.kidScale);
  return adults + kids * kidScale;
}
