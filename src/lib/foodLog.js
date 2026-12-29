/**
 * Food log helpers for planned meals, extras, and custom foods.
 * Existing saved entries without ids still load and count toward totals.
 */

import { COMMON_FOODS, getCommonFood } from '../data/commonFoods.js';

export function roundMacro(value) {
  return Math.round((Number(value) || 0) * 10) / 10;
}

export function scaleFoodMacros(food, quantity) {
  const qty = Math.max(0, Number(quantity) || 0);
  const protein = roundMacro((food.protein || 0) * qty);
  const carbs = roundMacro((food.carbs || 0) * qty);
  const fat = roundMacro((food.fat || 0) * qty);
  const calories = food.calories != null
    ? Math.round((Number(food.calories) || 0) * qty)
    : Math.round(4 * protein + 4 * carbs + 9 * fat);
  return { calories, protein, carbs, fat };
}

export function formatFoodPortion(quantity, unit) {
  const qty = Number(quantity) || 0;
  const whole = Math.floor(qty);
  const frac = Math.round((qty - whole) * 100) / 100;
  const fraction = { 0.25: '1/4', 0.5: '1/2', 0.75: '3/4' }[frac];
  const amount = fraction ? (whole ? `${whole} ${fraction}` : fraction) : String(Math.round(qty * 100) / 100);
  if (unit === 'count') {
    return amount;
  }
  const plural = qty === 1 ? unit : `${unit}s`;
  return `${amount} ${plural}`;
}

export function normalizeFoodEntry(item, index = 0) {
  if (!item || typeof item !== 'object') {
    return null;
  }
  return {
    id: item.id || `legacy-${item.date || 'day'}-${item.mealId || item.name || 'item'}-${index}`,
    date: item.date,
    name: item.name || 'Food',
    mealId: item.mealId || null,
    foodId: item.foodId || null,
    customFoodId: item.customFoodId || null,
    quantity: item.quantity == null ? 1 : Number(item.quantity),
    unit: item.unit || 'serving',
    calories: Number(item.calories) || 0,
    protein: Number(item.protein) || 0,
    carbs: Number(item.carbs) || 0,
    fat: Number(item.fat) || 0,
    source: item.source || (item.mealId ? 'plan' : 'extra'),
    replacedMealId: item.replacedMealId || null,
  };
}

export function normalizeFoodLog(log) {
  return (Array.isArray(log) ? log : [])
    .map((item, index) => normalizeFoodEntry(item, index))
    .filter(Boolean);
}

export function sumFoodEntries(entries) {
  return (entries || []).reduce((acc, item) => ({
    calories: acc.calories + (Number(item.calories) || 0),
    protein: acc.protein + (Number(item.protein) || 0),
    carbs: acc.carbs + (Number(item.carbs) || 0),
    fat: acc.fat + (Number(item.fat) || 0),
  }), { calories: 0, protein: 0, carbs: 0, fat: 0 });
}

export function searchFoods(query, foods = COMMON_FOODS) {
  const needle = String(query || '').trim().toLowerCase();
  if (!needle) {
    return foods.slice();
  }
  return foods.filter((item) => {
    const haystack = [item.name, item.category, ...(item.aliases || [])].join(' ').toLowerCase();
    return haystack.includes(needle);
  });
}

export function resolveLoggedFood(foodId, customFoods = []) {
  return getCommonFood(foodId) || (customFoods || []).find((item) => item.id === foodId) || null;
}

export function buildExtraEntry({ date, food, quantity, replacedMealId = null }) {
  const macros = scaleFoodMacros(food, quantity);
  return {
    id: `food-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    date,
    name: food.name,
    mealId: null,
    foodId: food.id && !String(food.id).startsWith('custom-') ? food.id : null,
    customFoodId: food.id && String(food.id).startsWith('custom-') ? food.id : null,
    quantity: Number(quantity) || 1,
    unit: food.unit || 'serving',
    ...macros,
    source: food.id && String(food.id).startsWith('custom-') ? 'custom' : 'extra',
    replacedMealId,
  };
}

export function recentFoodsFromLog(log, customFoods = [], limit = 8) {
  const seen = new Set();
  const recent = [];
  [...normalizeFoodLog(log)].reverse().forEach((entry) => {
    const key = entry.foodId || entry.customFoodId;
    if (!key || seen.has(key)) {
      return;
    }
    const food = resolveLoggedFood(key, customFoods);
    if (!food) {
      return;
    }
    seen.add(key);
    recent.push(food);
  });
  return recent.slice(0, limit);
}
