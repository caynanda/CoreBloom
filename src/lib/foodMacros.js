/**
 * Household-unit macros used to keep meal calories aligned with the portions shown.
 * Values are everyday kitchen estimates for cups, spoons, and countable pieces.
 */

export const FOOD_MACROS = {
  'rolled oats|cup': { protein: 10, carbs: 54, fat: 6 },
  'milk|cup': { protein: 8, carbs: 12, fat: 5 },
  'milk|tablespoon': { protein: 0.5, carbs: 0.75, fat: 0.3 },
  'banana|count': { protein: 1.3, carbs: 27, fat: 0.4 },
  'peanut butter|tablespoon': { protein: 4, carbs: 3, fat: 8 },
  'cottage cheese|cup': { protein: 24, carbs: 8, fat: 5 },
  'cinnamon|teaspoon': { protein: 0, carbs: 0.6, fat: 0 },
  'eggs|count': { protein: 6.3, carbs: 0.4, fat: 4.8 },
  'whole grain bread|count': { protein: 4, carbs: 14, fat: 1.2 },
  'butter|teaspoon': { protein: 0, carbs: 0, fat: 3.8 },
  'berries|cup': { protein: 1, carbs: 18, fat: 0.4 },
  'canned peaches|cup': { protein: 1, carbs: 20, fat: 0.1 },
  'granola|cup': { protein: 10, carbs: 64, fat: 14 },
  'potato|count': { protein: 4.3, carbs: 37, fat: 0.2 },
  'olive oil|teaspoon': { protein: 0, carbs: 0, fat: 4.5 },
  'cheddar cheese|cup': { protein: 28, carbs: 1.5, fat: 37 },
  'spinach|cup': { protein: 0.9, carbs: 1.1, fat: 0.1 },
  'whole wheat tortilla|count': { protein: 4, carbs: 24, fat: 3.5 },
  'turkey slices|count': { protein: 3, carbs: 0.5, fat: 0.5 },
  'cheddar slices|count': { protein: 5, carbs: 0.6, fat: 6.5 },
  'cheddar slice|count': { protein: 5, carbs: 0.6, fat: 6.5 },
  'cucumber|cup': { protein: 0.7, carbs: 3.8, fat: 0.1 },
  'mayonnaise|teaspoon': { protein: 0, carbs: 0.1, fat: 3.3 },
  'mayonnaise|tablespoon': { protein: 0.1, carbs: 0.3, fat: 10 },
  'cooked chicken|cup': { protein: 43, carbs: 0, fat: 5 },
  'cooked rice|cup': { protein: 4.3, carbs: 45, fat: 0.4 },
  'green beans|cup': { protein: 2, carbs: 8, fat: 0.2 },
  'soy sauce|teaspoon': { protein: 1, carbs: 1, fat: 0 },
  'cooked pasta|cup': { protein: 8, carbs: 43, fat: 1.3 },
  'canned tuna|count': { protein: 22, carbs: 0, fat: 1 },
  'peas|cup': { protein: 8, carbs: 21, fat: 0.4 },
  'celery|cup': { protein: 0.7, carbs: 3, fat: 0.2 },
  'black beans|cup': { protein: 15, carbs: 41, fat: 0.9 },
  'shredded cheese|cup': { protein: 28, carbs: 1.5, fat: 37 },
  'mild tomato sauce|cup': { protein: 2, carbs: 8, fat: 0.2 },
  'mild tomato sauce|tablespoon': { protein: 0.2, carbs: 1, fat: 0 },
  'apple|count': { protein: 0.5, carbs: 25, fat: 0.3 },
  'whole grain crackers|count': { protein: 0.7, carbs: 3.5, fat: 0.8 },
  'hummus|cup': { protein: 12, carbs: 24, fat: 14 },
  'carrots|cup': { protein: 1.2, carbs: 12, fat: 0.3 },
  'chicken breast|count': { protein: 43, carbs: 0, fat: 5 },
  'garlic powder|teaspoon': { protein: 0.2, carbs: 0.8, fat: 0 },
  'ground beef|cup': { protein: 38, carbs: 0, fat: 16 },
  'onion|cup': { protein: 1.8, carbs: 15, fat: 0.2 },
  'salmon fillet|count': { protein: 34, carbs: 0, fat: 12 },
  'broccoli|cup': { protein: 2.6, carbs: 6, fat: 0.3 },
  'ground turkey|cup': { protein: 36, carbs: 0, fat: 12 },
};

function roundMacro(value) {
  return Math.round((Number(value) || 0) * 10) / 10;
}

export function macrosForIngredient(ingredient) {
  if (!ingredient) {
    return null;
  }
  return FOOD_MACROS[`${ingredient.name}|${ingredient.unit}`] || null;
}

export function macrosFromIngredients(ingredients = []) {
  const totals = (ingredients || []).reduce((sum, ingredient) => {
    const per = macrosForIngredient(ingredient);
    if (!per) {
      return sum;
    }
    const quantity = Number(ingredient.quantity) || 0;
    return {
      protein: sum.protein + per.protein * quantity,
      carbs: sum.carbs + per.carbs * quantity,
      fat: sum.fat + per.fat * quantity,
    };
  }, { protein: 0, carbs: 0, fat: 0 });

  const protein = roundMacro(totals.protein);
  const carbs = roundMacro(totals.carbs);
  const fat = roundMacro(totals.fat);
  return {
    calories: Math.round(4 * protein + 4 * carbs + 9 * fat),
    protein,
    carbs,
    fat,
  };
}
