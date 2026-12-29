import React, { useMemo, useState } from 'react';
import { COMMON_FOODS } from '../data/commonFoods.js';
import {
  buildExtraEntry,
  formatFoodPortion,
  recentFoodsFromLog,
  resolveLoggedFood,
  scaleFoodMacros,
  searchFoods,
} from '../lib/foodLog.js';
import {
  getCustomFoods,
  getFavoriteFoodIds,
  getFoodLog,
  logFood,
  saveCustomFood,
  toggleFavoriteFood,
  unlogMeal,
} from '../lib/appState.js';
import { formatMacro } from '../lib/nutrition.js';

const UNITS = ['cup', 'tablespoon', 'teaspoon', 'ounce', 'count', 'serving'];

function FoodRow({ food, favorite, onPick, onFavorite }) {
  const macros = scaleFoodMacros(food, 1);
  return (
    <div className="food-pick">
      <button className="food-pick-main" type="button" onClick={() => onPick(food)}>
        <b>{food.name}</b>
        <span className="muted">{formatFoodPortion(1, food.unit)} · {macros.calories} kcal · {formatMacro(macros.protein)} g protein</span>
      </button>
      <button className="icon-btn" type="button" aria-label={favorite ? `Remove ${food.name} from favorites` : `Save ${food.name} as a favorite`} onClick={() => onFavorite(food.id)}>
        {favorite ? '★' : '☆'}
      </button>
    </div>
  );
}

export default function AddFood({ date, meals, replaceMealId, onClose, onLogged }) {
  const [tab, setTab] = useState('search');
  const [query, setQuery] = useState('');
  const [selected, setSelected] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [replaceId, setReplaceId] = useState(replaceMealId || '');
  const [customFoods, setCustomFoods] = useState(getCustomFoods());
  const [favorites, setFavorites] = useState(getFavoriteFoodIds());
  const [custom, setCustom] = useState({
    name: '',
    unit: 'serving',
    calories: '',
    protein: '',
    carbs: '',
    fat: '',
  });

  const catalog = useMemo(() => [...COMMON_FOODS, ...customFoods], [customFoods]);
  const recent = recentFoodsFromLog(getFoodLog(), customFoods);
  const favoriteFoods = favorites.map((id) => resolveLoggedFood(id, customFoods)).filter(Boolean);
  const results = tab === 'recent' ? recent : tab === 'favorites' ? favoriteFoods : searchFoods(query, catalog);

  const pick = (food) => {
    setSelected(food);
    setQuantity(food.unit === 'count' ? 1 : 1);
  };

  const saveFavorite = (foodId) => {
    setFavorites(toggleFavoriteFood(foodId));
  };

  const logSelected = () => {
    if (!selected) {
      return;
    }
    if (replaceId) {
      unlogMeal(date, replaceId);
    }
    logFood(buildExtraEntry({
      date,
      food: selected,
      quantity,
      replacedMealId: replaceId || null,
    }));
    onLogged();
  };

  const createCustom = () => {
    const name = custom.name.trim();
    if (!name) {
      return;
    }
    const food = {
      id: `custom-${Date.now()}`,
      name,
      unit: custom.unit,
      step: custom.unit === 'count' ? 1 : 0.5,
      calories: Number(custom.calories) || 0,
      protein: Number(custom.protein) || 0,
      carbs: Number(custom.carbs) || 0,
      fat: Number(custom.fat) || 0,
      aliases: [],
      category: 'custom',
    };
    setCustomFoods(saveCustomFood(food));
    setSelected(food);
    setQuantity(1);
    setTab('search');
  };

  const preview = selected ? scaleFoodMacros(selected, quantity) : null;
  const step = selected?.step || 0.5;

  return (
    <article className="card add-food">
      <div className="add-food-head">
        <h2>Add food</h2>
        <button className="btn btn-ghost" type="button" onClick={onClose}>Close</button>
      </div>
      <p className="muted">Search common foods, drinks, and snacks. Values are bundled from USDA FoodData Central portions.</p>

      <div className="chip-row" style={{ marginBottom: 10 }}>
        {[
          ['search', 'Search'],
          ['recent', 'Recent'],
          ['favorites', 'Favorites'],
          ['custom', 'Custom'],
        ].map(([id, label]) => (
          <button key={id} className={`choice ${tab === id ? 'on' : ''}`} type="button" onClick={() => setTab(id)}>{label}</button>
        ))}
      </div>

      {tab === 'search' && (
        <div className="field">
          <label htmlFor="food-search">Search foods</label>
          <input id="food-search" className="input" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Coffee, banana, pizza" />
        </div>
      )}

      {tab === 'custom' ? (
        <div>
          <div className="field">
            <label htmlFor="custom-name">Food name</label>
            <input id="custom-name" className="input" value={custom.name} onChange={(e) => setCustom({ ...custom, name: e.target.value })} />
          </div>
          <div className="field">
            <label htmlFor="custom-unit">Unit for 1 serving</label>
            <select id="custom-unit" className="select" value={custom.unit} onChange={(e) => setCustom({ ...custom, unit: e.target.value })}>
              {UNITS.map((unit) => <option key={unit} value={unit}>{unit}</option>)}
            </select>
          </div>
          <div className="macro-grid">
            {[
              ['calories', 'Calories'],
              ['protein', 'Protein g'],
              ['carbs', 'Carbs g'],
              ['fat', 'Fat g'],
            ].map(([key, label]) => (
              <div className="field" key={key}>
                <label htmlFor={`custom-${key}`}>{label}</label>
                <input id={`custom-${key}`} className="input" type="number" min="0" value={custom[key]} onChange={(e) => setCustom({ ...custom, [key]: e.target.value })} />
              </div>
            ))}
          </div>
          <button className="btn btn-primary" type="button" onClick={createCustom}>Save custom food</button>
        </div>
      ) : (
        <div className="food-pick-list">
          {results.length === 0 && <p className="muted">No foods match that search.</p>}
          {results.slice(0, 12).map((food) => (
            <FoodRow
              key={food.id}
              food={food}
              favorite={favorites.includes(food.id)}
              onPick={pick}
              onFavorite={saveFavorite}
            />
          ))}
        </div>
      )}

      {selected && (
        <div className="selected-food">
          <h3>{selected.name}</h3>
          <div className="stepper-controls">
            <button className="stepper-btn" type="button" aria-label="Smaller portion" onClick={() => setQuantity((value) => Math.max(step, Math.round((value - step) * 100) / 100))}>−</button>
            <b>{formatFoodPortion(quantity, selected.unit)}</b>
            <button className="stepper-btn" type="button" aria-label="Larger portion" onClick={() => setQuantity((value) => Math.round((value + step) * 100) / 100)}>+</button>
          </div>
          <p className="muted">{preview.calories} kcal · {formatMacro(preview.protein)} g protein · {formatMacro(preview.carbs)} g carbohydrates · {formatMacro(preview.fat)} g fat</p>
          <div className="field">
            <label htmlFor="replace-meal">Replace a suggested meal</label>
            <select id="replace-meal" className="select" value={replaceId} onChange={(e) => setReplaceId(e.target.value)}>
              <option value="">Keep this as an extra</option>
              {meals.map((meal) => (
                <option key={meal.id} value={meal.id}>{meal.slot}: {meal.name}</option>
              ))}
            </select>
          </div>
          <button className="btn btn-primary" type="button" onClick={logSelected}>Log this food</button>
        </div>
      )}
    </article>
  );
}
