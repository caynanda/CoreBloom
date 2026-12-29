/**
 * Fast family meals, daily template, and banned ingredient list.
 * Portions use cups, tablespoons, teaspoons, and countable units.
 */

export const BANNED_INGREDIENTS = [
  'bell pepper',
  'bell peppers',
  'chili pepper',
  'chili peppers',
  'avocado',
  'vinegar',
  'vinaigrette',
  'pickle',
  'pickles',
  'sauerkraut',
  'sour cream',
  'plain yogurt',
  'tart yogurt',
  'lemon',
  'lime',
  'lemon juice',
  'lime juice',
];

function macros(protein, carbs, fat) {
  const calories = Math.round(4 * protein + 4 * carbs + 9 * fat);
  return { calories, protein, carbs, fat };
}

function meal(partial) {
  return {
    servings: 1,
    kidScale: 0.5,
    recipe: [],
    ingredients: [],
    ...partial,
    macros: macros(partial.protein, partial.carbs, partial.fat),
  };
}

export const MEALS = [
  meal({
    id: 'oatmeal-banana-pb',
    slot: 'breakfast',
    name: 'Banana peanut butter oatmeal',
    protein: 28,
    carbs: 62,
    fat: 16,
    ingredients: [
      { name: 'rolled oats', quantity: 0.75, unit: 'cup' },
      { name: 'milk', quantity: 1, unit: 'cup' },
      { name: 'banana', quantity: 1, unit: 'count' },
      { name: 'peanut butter', quantity: 1, unit: 'tablespoon' },
      { name: 'cottage cheese', quantity: 0.5, unit: 'cup' },
      { name: 'cinnamon', quantity: 0.25, unit: 'teaspoon' },
    ],
    recipe: [
      'Simmer oats in milk for 5 minutes.',
      'Stir in the cottage cheese until the oats are creamy. The cottage cheese is mixed through the bowl on purpose.',
      'Slice the banana on top.',
      'Add peanut butter and cinnamon.',
    ],
  }),
  meal({
    id: 'eggs-toast-berries',
    slot: 'breakfast',
    name: 'Scrambled eggs with toast and berries',
    protein: 22,
    carbs: 32,
    fat: 16,
    ingredients: [
      { name: 'eggs', quantity: 2, unit: 'count' },
      { name: 'whole grain bread', quantity: 2, unit: 'count' },
      { name: 'butter', quantity: 1, unit: 'teaspoon' },
      { name: 'berries', quantity: 0.5, unit: 'cup' },
      { name: 'milk', quantity: 2, unit: 'tablespoon' },
    ],
    recipe: [
      'Whisk eggs with milk and scramble in butter.',
      'Toast the bread.',
      'Serve with berries.',
    ],
  }),
  meal({
    id: 'cottage-cheese-peach',
    slot: 'breakfast',
    name: 'Cottage cheese bowl with peaches and granola',
    protein: 24,
    carbs: 36,
    fat: 8,
    ingredients: [
      { name: 'cottage cheese', quantity: 1, unit: 'cup' },
      { name: 'canned peaches', quantity: 0.5, unit: 'cup' },
      { name: 'granola', quantity: 0.25, unit: 'cup' },
    ],
    recipe: [
      'Spoon cottage cheese into a bowl.',
      'Top with drained peaches and granola.',
    ],
  }),
  meal({
    id: 'potato-egg-hash',
    slot: 'breakfast',
    name: 'Potato and egg skillet',
    protein: 20,
    carbs: 34,
    fat: 14,
    ingredients: [
      { name: 'potato', quantity: 1, unit: 'count' },
      { name: 'eggs', quantity: 2, unit: 'count' },
      { name: 'olive oil', quantity: 1, unit: 'teaspoon' },
      { name: 'cheddar cheese', quantity: 0.25, unit: 'cup' },
      { name: 'spinach', quantity: 1, unit: 'cup' },
    ],
    recipe: [
      'Dice the potato and cook in olive oil until tender.',
      'Add spinach, then crack in the eggs.',
      'Sprinkle cheddar and cook until the eggs set.',
    ],
  }),
  meal({
    id: 'turkey-cheddar-wrap',
    slot: 'lunch',
    name: 'Turkey cheddar wrap with cucumber',
    protein: 36,
    carbs: 38,
    fat: 16,
    ingredients: [
      { name: 'whole wheat tortilla', quantity: 1, unit: 'count' },
      { name: 'turkey slices', quantity: 5, unit: 'count' },
      { name: 'cheddar slices', quantity: 2, unit: 'count' },
      { name: 'cucumber', quantity: 0.5, unit: 'cup' },
      { name: 'mayonnaise', quantity: 1, unit: 'teaspoon' },
    ],
    recipe: [
      'Spread mayonnaise on the tortilla.',
      'Layer turkey, cheddar, and cucumber.',
      'Roll tightly and slice.',
    ],
  }),
  meal({
    id: 'chicken-rice-bowl',
    slot: 'lunch',
    name: 'Chicken rice bowl with green beans',
    protein: 32,
    carbs: 42,
    fat: 10,
    ingredients: [
      { name: 'cooked chicken', quantity: 1, unit: 'cup' },
      { name: 'cooked rice', quantity: 1, unit: 'cup' },
      { name: 'green beans', quantity: 1, unit: 'cup' },
      { name: 'olive oil', quantity: 1, unit: 'teaspoon' },
      { name: 'soy sauce', quantity: 1, unit: 'teaspoon' },
    ],
    recipe: [
      'Warm the rice, chicken, and green beans.',
      'Toss with olive oil and soy sauce.',
    ],
  }),
  meal({
    id: 'tuna-pasta',
    slot: 'lunch',
    name: 'Tuna pasta with peas',
    protein: 30,
    carbs: 44,
    fat: 12,
    ingredients: [
      { name: 'cooked pasta', quantity: 1, unit: 'cup' },
      { name: 'canned tuna', quantity: 1, unit: 'count' },
      { name: 'peas', quantity: 0.5, unit: 'cup' },
      { name: 'mayonnaise', quantity: 1, unit: 'tablespoon' },
      { name: 'celery', quantity: 0.25, unit: 'cup' },
    ],
    recipe: [
      'Drain the tuna and flake it into a bowl.',
      'Stir in pasta, peas, celery, and mayonnaise.',
    ],
  }),
  meal({
    id: 'bean-cheese-quesadilla',
    slot: 'lunch',
    name: 'Bean and cheese quesadilla',
    protein: 22,
    carbs: 38,
    fat: 16,
    ingredients: [
      { name: 'whole wheat tortilla', quantity: 1, unit: 'count' },
      { name: 'black beans', quantity: 0.5, unit: 'cup' },
      { name: 'shredded cheese', quantity: 0.5, unit: 'cup' },
      { name: 'mild tomato sauce', quantity: 2, unit: 'tablespoon' },
    ],
    recipe: [
      'Mash beans and spread on half the tortilla.',
      'Add cheese, fold, and cook in a skillet until golden.',
      'Serve with mild tomato sauce.',
    ],
  }),
  meal({
    id: 'apple-cheddar',
    slot: 'snack',
    name: 'Apple and cheddar',
    protein: 16,
    carbs: 24,
    fat: 12,
    ingredients: [
      { name: 'apple', quantity: 1, unit: 'count' },
      { name: 'cheddar slices', quantity: 2, unit: 'count' },
      { name: 'cottage cheese', quantity: 0.5, unit: 'cup' },
    ],
    recipe: [
      'Slice the apple and serve with cheddar and cottage cheese.',
    ],
  }),
  meal({
    id: 'banana-pb',
    slot: 'snack',
    name: 'Banana and peanut butter',
    protein: 8,
    carbs: 28,
    fat: 8,
    ingredients: [
      { name: 'banana', quantity: 1, unit: 'count' },
      { name: 'peanut butter', quantity: 1, unit: 'tablespoon' },
    ],
    recipe: [
      'Slice the banana and dip in peanut butter.',
    ],
  }),
  meal({
    id: 'cottage-cheese-berries',
    slot: 'snack',
    name: 'Cottage cheese and berries',
    protein: 14,
    carbs: 12,
    fat: 4,
    ingredients: [
      { name: 'cottage cheese', quantity: 0.5, unit: 'cup' },
      { name: 'berries', quantity: 0.5, unit: 'cup' },
    ],
    recipe: [
      'Spoon cottage cheese into a bowl and top with berries.',
    ],
  }),
  meal({
    id: 'crackers-cheese',
    slot: 'snack',
    name: 'Cheese and whole grain crackers',
    protein: 8,
    carbs: 16,
    fat: 8,
    ingredients: [
      { name: 'whole grain crackers', quantity: 6, unit: 'count' },
      { name: 'cheddar slice', quantity: 1, unit: 'count' },
    ],
    recipe: [
      'Serve crackers with cheddar slices.',
    ],
  }),
  meal({
    id: 'hummus-carrots',
    slot: 'snack',
    name: 'Hummus and carrots',
    protein: 6,
    carbs: 18,
    fat: 7,
    ingredients: [
      { name: 'hummus', quantity: 0.25, unit: 'cup' },
      { name: 'carrots', quantity: 1, unit: 'cup' },
    ],
    recipe: [
      'Slice carrots and serve with hummus.',
    ],
  }),
  meal({
    id: 'baked-chicken-rice',
    slot: 'dinner',
    name: 'Baked chicken, rice, and carrots',
    protein: 46,
    carbs: 52,
    fat: 14,
    ingredients: [
      { name: 'chicken breast', quantity: 1, unit: 'count' },
      { name: 'cooked rice', quantity: 1.25, unit: 'cup' },
      { name: 'carrots', quantity: 1, unit: 'cup' },
      { name: 'olive oil', quantity: 1, unit: 'teaspoon' },
      { name: 'garlic powder', quantity: 0.25, unit: 'teaspoon' },
    ],
    recipe: [
      'Rub chicken with olive oil and garlic powder.',
      'Bake at 400 F until cooked through, about 20 minutes.',
      'Serve with rice and steamed carrots.',
    ],
  }),
  meal({
    id: 'beef-potato-skillet',
    slot: 'dinner',
    name: 'Beef and potato skillet with green beans',
    protein: 32,
    carbs: 40,
    fat: 16,
    ingredients: [
      { name: 'ground beef', quantity: 0.75, unit: 'cup' },
      { name: 'potato', quantity: 1, unit: 'count' },
      { name: 'green beans', quantity: 1, unit: 'cup' },
      { name: 'olive oil', quantity: 1, unit: 'teaspoon' },
      { name: 'onion', quantity: 0.25, unit: 'cup' },
    ],
    recipe: [
      'Brown beef with onion in olive oil.',
      'Add diced potato and cook until tender.',
      'Stir in green beans and heat through.',
    ],
  }),
  meal({
    id: 'salmon-rice-broccoli',
    slot: 'dinner',
    name: 'Salmon, rice, and broccoli',
    protein: 34,
    carbs: 40,
    fat: 16,
    ingredients: [
      { name: 'salmon fillet', quantity: 1, unit: 'count' },
      { name: 'cooked rice', quantity: 1, unit: 'cup' },
      { name: 'broccoli', quantity: 1, unit: 'cup' },
      { name: 'olive oil', quantity: 1, unit: 'teaspoon' },
      { name: 'garlic powder', quantity: 0.25, unit: 'teaspoon' },
    ],
    recipe: [
      'Brush salmon with olive oil and garlic powder.',
      'Bake at 400 F for 12 minutes.',
      'Serve with rice and steamed broccoli.',
    ],
  }),
  meal({
    id: 'turkey-pasta',
    slot: 'dinner',
    name: 'Pasta with turkey meat sauce',
    protein: 34,
    carbs: 52,
    fat: 12,
    ingredients: [
      { name: 'cooked pasta', quantity: 1.5, unit: 'cup' },
      { name: 'ground turkey', quantity: 0.75, unit: 'cup' },
      { name: 'mild tomato sauce', quantity: 0.75, unit: 'cup' },
      { name: 'onion', quantity: 0.25, unit: 'cup' },
      { name: 'olive oil', quantity: 1, unit: 'teaspoon' },
    ],
    recipe: [
      'Cook onion and turkey in olive oil.',
      'Stir in mild tomato sauce and simmer 8 minutes.',
      'Serve over pasta.',
    ],
  }),
];

export const MEAL_MAP = MEALS.reduce((map, item) => {
  map[item.id] = item;
  return map;
}, {});

export const DAILY_TEMPLATE = {
  breakfast: 'oatmeal-banana-pb',
  lunch: 'turkey-cheddar-wrap',
  snack: 'apple-cheddar',
  dinner: 'baked-chicken-rice',
};

export const SLOT_ALTERNATIVES = {
  breakfast: ['oatmeal-banana-pb', 'eggs-toast-berries', 'cottage-cheese-peach', 'potato-egg-hash'],
  lunch: ['turkey-cheddar-wrap', 'chicken-rice-bowl', 'tuna-pasta', 'bean-cheese-quesadilla'],
  snack: ['apple-cheddar', 'banana-pb', 'cottage-cheese-berries', 'crackers-cheese', 'hummus-carrots'],
  dinner: ['baked-chicken-rice', 'beef-potato-skillet', 'salmon-rice-broccoli', 'turkey-pasta'],
};

export function getMealById(id) {
  return MEAL_MAP[id] || null;
}

export function listMeals() {
  return MEALS.slice();
}

export function getMealsForSlot(slot) {
  return MEALS.filter((item) => item.slot === slot);
}
