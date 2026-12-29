/**
 * Common foods, drinks, and snacks for logging meals outside the plan.
 * Values are rounded from USDA FoodData Central portions and work offline.
 * Source: https://fdc.nal.usda.gov/
 */

function food(partial) {
  return {
    aliases: [],
    category: 'food',
    step: 0.5,
    ...partial,
  };
}

export const COMMON_FOODS = [
  food({ id: 'coffee-black', name: 'Coffee, black', aliases: ['coffee', 'black coffee'], category: 'drink', unit: 'cup', calories: 2, protein: 0.3, carbs: 0, fat: 0 }),
  food({ id: 'coffee-milk', name: 'Coffee with milk', aliases: ['coffee', 'latte', 'coffee with cream'], category: 'drink', unit: 'cup', calories: 20, protein: 1, carbs: 1.5, fat: 1 }),
  food({ id: 'tea-black', name: 'Tea, unsweetened', aliases: ['tea', 'black tea', 'green tea'], category: 'drink', unit: 'cup', calories: 2, protein: 0, carbs: 0.5, fat: 0 }),
  food({ id: 'tea-sweet', name: 'Tea, sweetened', aliases: ['sweet tea', 'iced tea'], category: 'drink', unit: 'cup', calories: 70, protein: 0, carbs: 18, fat: 0 }),
  food({ id: 'water', name: 'Water', aliases: ['sparkling water'], category: 'drink', unit: 'cup', calories: 0, protein: 0, carbs: 0, fat: 0 }),
  food({ id: 'orange-juice', name: 'Orange juice', aliases: ['oj', 'juice'], category: 'drink', unit: 'cup', calories: 112, protein: 1.7, carbs: 26, fat: 0.5 }),
  food({ id: 'apple-juice', name: 'Apple juice', aliases: ['juice'], category: 'drink', unit: 'cup', calories: 114, protein: 0.2, carbs: 28, fat: 0.3 }),
  food({ id: 'cola', name: 'Cola', aliases: ['soda', 'soft drink', 'coke'], category: 'drink', unit: 'cup', calories: 93, protein: 0, carbs: 26, fat: 0 }),
  food({ id: 'milk-whole', name: 'Milk, whole', aliases: ['milk'], category: 'drink', unit: 'cup', calories: 149, protein: 7.7, carbs: 12, fat: 8 }),
  food({ id: 'milk-2', name: 'Milk, 2%', aliases: ['milk'], category: 'drink', unit: 'cup', calories: 122, protein: 8.1, carbs: 12, fat: 4.8 }),
  food({ id: 'oat-milk', name: 'Oat milk', aliases: ['milk'], category: 'drink', unit: 'cup', calories: 120, protein: 3, carbs: 16, fat: 5 }),
  food({ id: 'protein-shake', name: 'Protein shake', aliases: ['shake', 'protein drink'], category: 'drink', unit: 'cup', calories: 160, protein: 30, carbs: 6, fat: 2.5 }),
  food({ id: 'beer', name: 'Beer', aliases: ['lager'], category: 'drink', unit: 'cup', step: 0.5, calories: 103, protein: 1.1, carbs: 8.5, fat: 0 }),
  food({ id: 'wine', name: 'Wine', aliases: ['red wine', 'white wine'], category: 'drink', unit: 'cup', step: 0.25, calories: 160, protein: 0.1, carbs: 5, fat: 0 }),

  food({ id: 'banana', name: 'Banana', aliases: ['fruit'], category: 'snack', unit: 'count', step: 1, calories: 105, protein: 1.3, carbs: 27, fat: 0.4 }),
  food({ id: 'apple', name: 'Apple', aliases: ['fruit'], category: 'snack', unit: 'count', step: 1, calories: 95, protein: 0.5, carbs: 25, fat: 0.3 }),
  food({ id: 'orange', name: 'Orange', aliases: ['fruit'], category: 'snack', unit: 'count', step: 1, calories: 62, protein: 1.2, carbs: 15, fat: 0.2 }),
  food({ id: 'grapes', name: 'Grapes', aliases: ['fruit'], category: 'snack', unit: 'cup', calories: 104, protein: 1.1, carbs: 27, fat: 0.2 }),
  food({ id: 'berries', name: 'Berries', aliases: ['blueberries', 'strawberries', 'fruit'], category: 'snack', unit: 'cup', calories: 70, protein: 1, carbs: 17, fat: 0.4 }),
  food({ id: 'almonds', name: 'Almonds', aliases: ['nuts'], category: 'snack', unit: 'ounce', step: 0.5, calories: 164, protein: 6, carbs: 6, fat: 14 }),
  food({ id: 'peanut-butter', name: 'Peanut butter', aliases: ['pb'], category: 'snack', unit: 'tablespoon', step: 0.5, calories: 94, protein: 3.5, carbs: 3.5, fat: 8 }),
  food({ id: 'cheese-stick', name: 'String cheese', aliases: ['cheese', 'mozzarella stick'], category: 'snack', unit: 'count', step: 1, calories: 80, protein: 7, carbs: 1, fat: 6 }),
  food({ id: 'cheddar-slice', name: 'Cheddar slice', aliases: ['cheese'], category: 'snack', unit: 'count', step: 1, calories: 113, protein: 7, carbs: 0.4, fat: 9 }),
  food({ id: 'greek-yogurt', name: 'Greek yogurt', aliases: ['yogurt'], category: 'snack', unit: 'cup', calories: 146, protein: 20, carbs: 8, fat: 4 }),
  food({ id: 'cottage-cheese', name: 'Cottage cheese', aliases: ['cheese'], category: 'snack', unit: 'cup', calories: 183, protein: 23, carbs: 10, fat: 5 }),
  food({ id: 'granola-bar', name: 'Granola bar', aliases: ['bar', 'snack bar'], category: 'snack', unit: 'count', step: 1, calories: 190, protein: 4, carbs: 29, fat: 7 }),
  food({ id: 'crackers', name: 'Crackers', aliases: ['saltines'], category: 'snack', unit: 'count', step: 1, calories: 16, protein: 0.3, carbs: 2.6, fat: 0.4 }),
  food({ id: 'chips', name: 'Potato chips', aliases: ['chips', 'crisps'], category: 'snack', unit: 'ounce', step: 0.5, calories: 152, protein: 2, carbs: 15, fat: 10 }),
  food({ id: 'hummus', name: 'Hummus', aliases: ['dip'], category: 'snack', unit: 'tablespoon', step: 1, calories: 27, protein: 1.2, carbs: 2.4, fat: 1.4 }),
  food({ id: 'cookie', name: 'Cookie', aliases: ['biscuit', 'sweet'], category: 'snack', unit: 'count', step: 1, calories: 140, protein: 1.5, carbs: 20, fat: 6 }),
  food({ id: 'chocolate', name: 'Chocolate', aliases: ['candy', 'sweet'], category: 'snack', unit: 'ounce', step: 0.5, calories: 155, protein: 1.4, carbs: 17, fat: 9 }),
  food({ id: 'ice-cream', name: 'Ice cream', aliases: ['dessert'], category: 'snack', unit: 'cup', calories: 273, protein: 4.6, carbs: 31, fat: 15 }),
  food({ id: 'popcorn', name: 'Popcorn, air-popped', aliases: ['popcorn'], category: 'snack', unit: 'cup', calories: 31, protein: 1, carbs: 6, fat: 0.4 }),

  food({ id: 'egg', name: 'Egg', aliases: ['eggs'], category: 'food', unit: 'count', step: 1, calories: 72, protein: 6.3, carbs: 0.4, fat: 4.8 }),
  food({ id: 'toast', name: 'Toast, whole grain', aliases: ['bread', 'toast'], category: 'food', unit: 'count', step: 1, calories: 81, protein: 4, carbs: 14, fat: 1.1 }),
  food({ id: 'oatmeal', name: 'Oatmeal, cooked', aliases: ['oats', 'porridge'], category: 'food', unit: 'cup', calories: 166, protein: 5.9, carbs: 28, fat: 3.6 }),
  food({ id: 'rice', name: 'Rice, cooked', aliases: ['white rice', 'brown rice'], category: 'food', unit: 'cup', calories: 206, protein: 4.3, carbs: 45, fat: 0.4 }),
  food({ id: 'pasta', name: 'Pasta, cooked', aliases: ['noodles', 'spaghetti'], category: 'food', unit: 'cup', calories: 221, protein: 8, carbs: 43, fat: 1.3 }),
  food({ id: 'chicken-breast', name: 'Chicken breast, cooked', aliases: ['chicken'], category: 'food', unit: 'ounce', step: 1, calories: 47, protein: 8.8, carbs: 0, fat: 1 }),
  food({ id: 'ground-beef', name: 'Ground beef, cooked', aliases: ['beef', 'hamburger meat'], category: 'food', unit: 'ounce', step: 1, calories: 71, protein: 7.3, carbs: 0, fat: 4.5 }),
  food({ id: 'salmon', name: 'Salmon, cooked', aliases: ['fish'], category: 'food', unit: 'ounce', step: 1, calories: 59, protein: 6.2, carbs: 0, fat: 3.6 }),
  food({ id: 'tuna', name: 'Tuna, canned in water', aliases: ['tuna', 'fish'], category: 'food', unit: 'ounce', step: 1, calories: 24, protein: 5.5, carbs: 0, fat: 0.2 }),
  food({ id: 'black-beans', name: 'Black beans', aliases: ['beans'], category: 'food', unit: 'cup', calories: 227, protein: 15, carbs: 41, fat: 0.9 }),
  food({ id: 'potato', name: 'Potato, baked', aliases: ['baked potato'], category: 'food', unit: 'count', step: 1, calories: 161, protein: 4.3, carbs: 37, fat: 0.2 }),
  food({ id: 'broccoli', name: 'Broccoli', aliases: ['vegetable'], category: 'food', unit: 'cup', calories: 55, protein: 3.7, carbs: 11, fat: 0.6 }),
  food({ id: 'salad', name: 'Side salad', aliases: ['salad', 'greens'], category: 'food', unit: 'cup', calories: 20, protein: 1.5, carbs: 3.5, fat: 0.3 }),
  food({ id: 'olive-oil', name: 'Olive oil', aliases: ['oil'], category: 'food', unit: 'tablespoon', step: 0.5, calories: 119, protein: 0, carbs: 0, fat: 13.5 }),
  food({ id: 'butter', name: 'Butter', aliases: [], category: 'food', unit: 'teaspoon', step: 1, calories: 34, protein: 0, carbs: 0, fat: 3.8 }),
  food({ id: 'pizza', name: 'Pizza, cheese', aliases: ['pizza slice'], category: 'food', unit: 'count', step: 1, calories: 285, protein: 12, carbs: 36, fat: 10 }),
  food({ id: 'burger', name: 'Hamburger', aliases: ['burger', 'cheeseburger'], category: 'food', unit: 'count', step: 1, calories: 354, protein: 20, carbs: 29, fat: 17 }),
  food({ id: 'fries', name: 'French fries', aliases: ['fries'], category: 'food', unit: 'cup', calories: 365, protein: 4, carbs: 48, fat: 17 }),
  food({ id: 'sandwich', name: 'Turkey sandwich', aliases: ['sandwich'], category: 'food', unit: 'count', step: 1, calories: 320, protein: 22, carbs: 34, fat: 10 }),
  food({ id: 'burrito', name: 'Bean burrito', aliases: ['burrito', 'wrap'], category: 'food', unit: 'count', step: 1, calories: 380, protein: 14, carbs: 55, fat: 12 }),
  food({ id: 'soup', name: 'Chicken noodle soup', aliases: ['soup'], category: 'food', unit: 'cup', calories: 75, protein: 4, carbs: 9, fat: 2.5 }),
];

export function getCommonFood(id) {
  return COMMON_FOODS.find((item) => item.id === id) || null;
}
