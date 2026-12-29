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

export function scaleMacros(macros, factor) {
  const f = Number(factor) || 0;
  return {
    calories: Math.round((macros.calories || 0) * f),
    protein: Math.round((macros.protein || 0) * f * 10) / 10,
    carbs: Math.round((macros.carbs || 0) * f * 10) / 10,
    fat: Math.round((macros.fat || 0) * f * 10) / 10,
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
  return (meals || []).reduce((total, meal) => addMacros(total, meal.macros || meal), emptyMacros());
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
