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
import { macrosForIngredient, macrosFromIngredients } from './foodMacros.js';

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
  return String(Math.round(Number(value) || 0));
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

const SPICE_TEASPOONS = new Set(['cinnamon', 'garlic powder']);

function roundPortion(quantity, unit, baseQuantity, name) {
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
    if (SPICE_TEASPOONS.has(name) || (Number(baseQuantity) || 0) <= 0.25) {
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
    quantity: roundPortion(ingredient.quantity * scale, ingredient.unit, ingredient.quantity, ingredient.name),
  }));
  const actual = portionScale(meal, ingredients);
  return applyPortionCaps({
    ...meal,
    scale: Math.round(actual * 100) / 100,
    ingredients,
    macros: macrosFromIngredients(ingredients),
  });
}

function applyPortionCaps(meal) {
  const ingredients = (meal.ingredients || []).map((ingredient) => {
    const cap = PORTION_CAPS[ingredient.name];
    const floor = PORTION_FLOORS[ingredient.name];
    let quantity = ingredient.quantity;
    if (cap && quantity > cap) {
      quantity = cap;
    }
    if (floor && quantity < floor) {
      quantity = floor;
    }
    if (quantity === ingredient.quantity) {
      return ingredient;
    }
    return { ...ingredient, quantity };
  });
  return { ...meal, ingredients, macros: macrosFromIngredients(ingredients) };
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
  const lowShare = plates.length
    ? Math.min(...plates.map((meal) => meal.macros.calories)) / Math.max(1, totals.calories)
    : 0;
  const sharePenalty = Math.max(0, topShare - 0.32) * 900;
  const lowSharePenalty = Math.max(0, 0.17 - lowShare) * 2200;
  const spreadPenalty = Math.max(0, spread - 0.35) * 140;
  const proteinOver = Math.max(0, totals.protein - targets.protein - 6);
  const carbGap = Math.abs((totals.carbs || 0) - (targets.carbs || 0));
  const fatGap = Math.abs((totals.fat || 0) - (targets.fat || 0));
  return calorieGap * 3 + proteinGap * 5 + proteinOver * 8 + carbGap * 1.3 + fatGap * 2.4 + imbalance * 18 + sharePenalty + lowSharePenalty + spreadPenalty;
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

function unitMacros(ingredient) {
  return macrosForIngredient(ingredient);
}

function stepFor(ingredient) {
  if (ingredient.unit === 'cup') return 0.25;
  if (ingredient.unit === 'tablespoon' || ingredient.unit === 'teaspoon') return 0.5;
  if (ingredient.unit === 'count') return ingredient.quantity >= 2 ? 1 : 0.5;
  return 0.25;
}

const PORTION_CAPS = {
  'cooked rice': 1.25,
  'rolled oats': 1.25,
  'cooked pasta': 2,
  potato: 2,
  banana: 1.5,
  apple: 1.5,
  berries: 1,
  'whole grain bread': 3,
  milk: 1.5,
  'peanut butter': 2,
  'cottage cheese': 1,
  'chicken breast': 1,
  'turkey slices': 8,
};

const PORTION_FLOORS = {
  'whole wheat tortilla': 1,
  'whole grain bread': 1,
  eggs: 1,
  'chicken breast': 1,
  'canned tuna': 1,
  'salmon fillet': 1,
  'rolled oats': 0.5,
  mayonnaise: 0.5,
};

function adjustIngredient(meal, name, direction) {
  const ingredient = (meal.ingredients || []).find((item) => item.name === name);
  const per = ingredient ? unitMacros(ingredient) : null;
  if (!ingredient || !per) {
    return null;
  }
  const delta = stepFor(ingredient) * direction;
  const raw = ingredient.quantity + delta;
  const nextQty = ingredient.unit === 'count'
    ? Math.max(0.5, Math.round(raw * 2) / 2)
    : roundPortion(raw, ingredient.unit, ingredient.quantity, ingredient.name);
  const cap = PORTION_CAPS[name];
  const floor = PORTION_FLOORS[name];
  if (direction > 0 && cap && nextQty > cap) {
    return null;
  }
  if (direction < 0 && floor && nextQty < floor) {
    return null;
  }
  const used = Math.round((nextQty - ingredient.quantity) * 100) / 100;
  if (!used || nextQty <= 0) {
    return null;
  }
  const ingredients = meal.ingredients.map((item) => (item.name === name ? { ...item, quantity: nextQty } : item));
  return {
    ...meal,
    ingredients,
    macros: macrosFromIngredients(ingredients),
  };
}

function rebalanceDayPlan(meals, targets) {
  let next = {
    breakfast: meals.breakfast,
    lunch: meals.lunch,
    snack: meals.snack,
    dinner: meals.dinner,
  };
  const carbFoods = ['cooked rice', 'rolled oats', 'cooked pasta', 'potato', 'banana', 'apple', 'whole grain bread', 'berries'];
  const proteinFoods = ['cottage cheese', 'turkey slices', 'cooked chicken', 'chicken breast'];
  for (let guard = 0; guard < 20; guard += 1) {
    const totals = sumDayMacros([next.breakfast, next.lunch, next.snack, next.dinner]);
    const carbShort = targets.carbs - totals.carbs;
    const proteinOver = totals.protein - targets.protein;
    const proteinShort = targets.protein - totals.protein;
    const calorieGap = totals.calories - targets.calories;
    const topShare = Math.max(...Object.values(next).map((meal) => meal.macros.calories)) / Math.max(1, totals.calories);
    if (carbShort <= 10 && proteinOver <= 5 && proteinShort <= 4 && topShare <= 0.34 && Math.abs(calorieGap) <= 12) {
      break;
    }
    let changed = false;
    if (carbShort > 10 && calorieGap < 20) {
      const slots = ['breakfast', 'lunch', 'snack', 'dinner']
        .slice()
        .sort((a, b) => next[a].macros.calories - next[b].macros.calories);
      for (const slot of slots) {
        for (const food of carbFoods) {
          const updated = adjustIngredient(next[slot], food, 1);
          if (!updated) continue;
          const trial = { ...next, [slot]: updated };
          const trialTotals = sumDayMacros([trial.breakfast, trial.lunch, trial.snack, trial.dinner]);
          const topShare = Math.max(...Object.values(trial).map((meal) => meal.macros.calories)) / Math.max(1, trialTotals.calories);
          if (trialTotals.calories <= targets.calories + 20 && trialTotals.carbs <= targets.carbs + 8 && topShare <= 0.34) {
            next = trial;
            changed = true;
            break;
          }
        }
        if (changed) break;
      }
    }
    if (!changed && proteinOver > 5 && carbShort > 8) {
      const slots = ['snack', 'breakfast', 'lunch', 'dinner'];
      for (const slot of slots) {
        for (const proteinFood of proteinFoods) {
          const trimmed = adjustIngredient(next[slot], proteinFood, -1);
          if (!trimmed) continue;
          for (const carbFood of carbFoods) {
            const updated = adjustIngredient(trimmed, carbFood, 1);
            if (!updated) continue;
            const trial = { ...next, [slot]: updated };
            const trialTotals = sumDayMacros([trial.breakfast, trial.lunch, trial.snack, trial.dinner]);
            const topShare = Math.max(...Object.values(trial).map((meal) => meal.macros.calories)) / Math.max(1, trialTotals.calories);
            if (
              Math.abs(trialTotals.calories - targets.calories) <= Math.abs(totals.calories - targets.calories) + 25
              && trialTotals.protein >= targets.protein - 4
              && trialTotals.protein < totals.protein
              && trialTotals.carbs > totals.carbs
              && topShare <= 0.34
            ) {
              next = trial;
              changed = true;
              break;
            }
          }
          if (changed) break;
        }
        if (changed) break;
      }
    }
    if (!changed && proteinOver > 5 && calorieGap > -20) {
      for (const slot of ['snack', 'breakfast', 'lunch', 'dinner']) {
        for (const food of proteinFoods) {
          const updated = adjustIngredient(next[slot], food, -1);
          if (!updated) continue;
          const trial = { ...next, [slot]: updated };
          const trialTotals = sumDayMacros([trial.breakfast, trial.lunch, trial.snack, trial.dinner]);
          const lowShare = Math.min(...Object.values(trial).map((meal) => meal.macros.calories)) / Math.max(1, trialTotals.calories);
          if (trialTotals.calories >= targets.calories - 20 && trialTotals.protein >= targets.protein - 4 && lowShare >= 0.15) {
            next = trial;
            changed = true;
            break;
          }
        }
        if (changed) break;
      }
    }
    if (!changed && proteinShort > 4) {
      const slots = ['lunch', 'snack', 'breakfast', 'dinner']
        .slice()
        .sort((a, b) => next[a].macros.calories - next[b].macros.calories);
      for (const slot of slots) {
        for (const food of proteinFoods) {
          const added = adjustIngredient(next[slot], food, 1);
          if (!added) continue;
          let candidate = added;
          let trialTotals = sumDayMacros([
            slot === 'breakfast' ? candidate : next.breakfast,
            slot === 'lunch' ? candidate : next.lunch,
            slot === 'snack' ? candidate : next.snack,
            slot === 'dinner' ? candidate : next.dinner,
          ]);
          if (trialTotals.calories > targets.calories + 15) {
            let trimmed = null;
            for (const carbFood of carbFoods) {
              trimmed = adjustIngredient(candidate, carbFood, -1);
              if (trimmed) break;
            }
            if (!trimmed) continue;
            candidate = trimmed;
          }
          const trial = { ...next, [slot]: candidate };
          trialTotals = sumDayMacros([trial.breakfast, trial.lunch, trial.snack, trial.dinner]);
          const nextShare = Math.max(...Object.values(trial).map((meal) => meal.macros.calories)) / Math.max(1, trialTotals.calories);
          if (
            trialTotals.protein > totals.protein
            && trialTotals.protein <= targets.protein + 6
            && Math.abs(trialTotals.calories - targets.calories) <= Math.abs(totals.calories - targets.calories) + 20
            && nextShare <= 0.34
          ) {
            next = trial;
            changed = true;
            break;
          }
        }
        if (changed) break;
      }
    }
    if (!changed && topShare > 0.34) {
      const slots = ['breakfast', 'lunch', 'snack', 'dinner'];
      const heavy = slots.slice().sort((a, b) => next[b].macros.calories - next[a].macros.calories)[0];
      const light = slots.slice().sort((a, b) => next[a].macros.calories - next[b].macros.calories)[0];
      for (const carbFood of carbFoods) {
        const trimmed = adjustIngredient(next[heavy], carbFood, -1);
        if (!trimmed) continue;
        for (const addFood of carbFoods) {
          const boosted = adjustIngredient(next[light], addFood, 1);
          if (!boosted) continue;
          const trial = { ...next, [heavy]: trimmed, [light]: boosted };
          const trialTotals = sumDayMacros([trial.breakfast, trial.lunch, trial.snack, trial.dinner]);
          const nextShare = Math.max(...Object.values(trial).map((meal) => meal.macros.calories)) / Math.max(1, trialTotals.calories);
          if (nextShare < topShare && Math.abs(trialTotals.calories - targets.calories) <= 25) {
            next = trial;
            changed = true;
            break;
          }
        }
        if (changed) break;
      }
    }
    if (!changed && Math.abs(calorieGap) > 12) {
      const slots = ['dinner', 'lunch', 'breakfast', 'snack'];
      const direction = calorieGap > 0 ? -1 : 1;
      const calorieFoods = [...carbFoods, 'olive oil', 'mayonnaise', 'peanut butter'];
      for (const slot of slots) {
        for (const food of calorieFoods) {
          const updated = adjustIngredient(next[slot], food, direction);
          if (!updated) continue;
          const trial = { ...next, [slot]: updated };
          const trialTotals = sumDayMacros([trial.breakfast, trial.lunch, trial.snack, trial.dinner]);
          const nextShare = Math.max(...Object.values(trial).map((meal) => meal.macros.calories)) / Math.max(1, trialTotals.calories);
          const lowShare = Math.min(...Object.values(trial).map((meal) => meal.macros.calories)) / Math.max(1, trialTotals.calories);
          if (
            Math.abs(trialTotals.calories - targets.calories) < Math.abs(calorieGap)
            && trialTotals.protein >= targets.protein - 6
            && nextShare <= 0.34
            && lowShare >= 0.15
          ) {
            next = trial;
            changed = true;
            break;
          }
        }
        if (changed) break;
      }
    }
    if (!changed) {
      break;
    }
  }
  return next;
}

function closeMacroGaps(meals, targets) {
  let next = { ...meals };
  const carbFoods = ['cooked rice', 'rolled oats', 'cooked pasta', 'potato', 'banana', 'apple', 'whole grain bread', 'berries'];
  const fatFoods = ['mayonnaise', 'olive oil', 'peanut butter', 'cheddar slices', 'cheddar slice', 'cheddar cheese', 'shredded cheese'];
  for (let guard = 0; guard < 16; guard += 1) {
    const totals = sumDayMacros([next.breakfast, next.lunch, next.snack, next.dinner]);
    const carbShort = targets.carbs - totals.carbs;
    const fatOver = totals.fat - targets.fat;
    const calorieGap = totals.calories - targets.calories;
    if (carbShort <= 8 && fatOver <= 3 && Math.abs(calorieGap) <= 12) {
      break;
    }
    let changed = false;
    if (fatOver > 3) {
      for (const slot of ['lunch', 'snack', 'dinner', 'breakfast']) {
        for (const food of fatFoods) {
          const updated = adjustIngredient(next[slot], food, -1);
          if (!updated) continue;
          const trial = { ...next, [slot]: updated };
          const trialTotals = sumDayMacros([trial.breakfast, trial.lunch, trial.snack, trial.dinner]);
          const lowShare = Math.min(...Object.values(trial).map((meal) => meal.macros.calories)) / Math.max(1, trialTotals.calories);
          if (trialTotals.fat < totals.fat && trialTotals.protein >= targets.protein - 8 && trialTotals.calories >= targets.calories - 90 && lowShare >= 0.15) {
            next = trial;
            changed = true;
            break;
          }
        }
        if (changed) break;
      }
    }
    if (!changed && carbShort > 8) {
      const slots = ['dinner', 'breakfast', 'lunch', 'snack']
        .slice()
        .sort((a, b) => next[a].macros.calories - next[b].macros.calories);
      for (const slot of slots) {
        for (const food of carbFoods) {
          const updated = adjustIngredient(next[slot], food, 1);
          if (!updated) continue;
          const trial = { ...next, [slot]: updated };
          const trialTotals = sumDayMacros([trial.breakfast, trial.lunch, trial.snack, trial.dinner]);
          const topShare = Math.max(...Object.values(trial).map((meal) => meal.macros.calories)) / Math.max(1, trialTotals.calories);
          if (trialTotals.carbs > totals.carbs && trialTotals.calories <= targets.calories + 45 && topShare <= 0.34) {
            next = trial;
            changed = true;
            break;
          }
        }
        if (changed) break;
      }
    }
    if (!changed && calorieGap < -12) {
      const slots = ['dinner', 'breakfast', 'lunch', 'snack']
        .slice()
        .sort((a, b) => next[a].macros.calories - next[b].macros.calories);
      const calorieFoods = [...carbFoods, 'milk'];
      let bestTrial = null;
      let bestGap = Math.abs(calorieGap);
      for (const slot of slots) {
        for (const food of calorieFoods) {
          const updated = adjustIngredient(next[slot], food, 1);
          if (!updated) continue;
          const trial = { ...next, [slot]: updated };
          const trialTotals = sumDayMacros([trial.breakfast, trial.lunch, trial.snack, trial.dinner]);
          const topShare = Math.max(...Object.values(trial).map((meal) => meal.macros.calories)) / Math.max(1, trialTotals.calories);
          const gap = Math.abs(trialTotals.calories - targets.calories);
          if (gap < bestGap && trialTotals.calories <= targets.calories + 25 && topShare <= 0.34) {
            bestTrial = trial;
            bestGap = gap;
          }
        }
      }
      if (bestTrial) {
        next = bestTrial;
        changed = true;
      }
    }
    if (!changed && calorieGap > 12) {
      const slots = ['breakfast', 'lunch', 'snack', 'dinner'];
      let bestTrial = null;
      let bestGap = Math.abs(calorieGap);
      for (const slot of slots) {
        for (const food of [...carbFoods, 'milk', 'carrots']) {
          const updated = adjustIngredient(next[slot], food, -1);
          if (!updated) continue;
          const trial = { ...next, [slot]: updated };
          const trialTotals = sumDayMacros([trial.breakfast, trial.lunch, trial.snack, trial.dinner]);
          const lowShare = Math.min(...Object.values(trial).map((meal) => meal.macros.calories)) / Math.max(1, trialTotals.calories);
          const gap = Math.abs(trialTotals.calories - targets.calories);
          if (gap < bestGap && trialTotals.protein >= targets.protein - 6 && lowShare >= 0.15) {
            bestTrial = trial;
            bestGap = gap;
          }
        }
      }
      if (bestTrial) {
        next = bestTrial;
        changed = true;
      }
    }
    if (!changed) {
      break;
    }
  }
  return next;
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
  best = searchSlots(base, targets, scaleFactors(0.7, 1.55, 0.05), best);
  const meals = closeMacroGaps(rebalanceDayPlan(best.meals, targets), targets);
  const totals = sumDayMacros([meals.breakfast, meals.lunch, meals.snack, meals.dinner]);

  return {
    meals,
    totals,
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
