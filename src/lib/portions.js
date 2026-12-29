export function formatQty(value) {
  const qty = Math.round(Number(value) * 100) / 100;
  const whole = Math.floor(qty);
  const frac = Math.round((qty - whole) * 100) / 100;
  const map = { 0.25: '1/4', 0.5: '1/2', 0.75: '3/4' };
  if (map[frac]) {
    return whole ? `${whole} ${map[frac]}` : map[frac];
  }
  return String(qty);
}

function unitWord(unit, quantity) {
  if (unit === 'count') {
    return '';
  }
  if (quantity <= 1) {
    return unit;
  }
  if (unit === 'tablespoon') return 'tablespoons';
  if (unit === 'teaspoon') return 'teaspoons';
  if (unit === 'cup') return 'cups';
  return unit;
}

export function formatPortion(ingredient) {
  const qty = formatQty(ingredient.quantity);
  if (ingredient.unit === 'count') {
    const singular = ingredient.name.replace(/s$/i, '');
    const name = ingredient.quantity > 1
      ? (/s$/i.test(ingredient.name) ? ingredient.name : `${ingredient.name}s`)
      : singular;
    return `${qty} ${name}`;
  }
  return `${qty} ${unitWord(ingredient.unit, ingredient.quantity)} ${ingredient.name}`;
}

export function formatGroceryItem(item) {
  return formatPortion(item);
}
