import React, { useEffect, useMemo, useRef, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { calcTargets, familyTotals, formatMacro, getSlotAlternatives } from '../lib/nutrition.js';
import { buildGroceryList } from '../lib/grocery.js';
import { scaleIngredientsForHousehold } from '../lib/householdPortions.js';
import { formatFoodPortion, scaleFoodMacros, sumFoodEntries } from '../lib/foodLog.js';
import {
  foodForDate,
  getMealPlan,
  getProfile,
  logFood,
  getFoodLog,
  removeFoodEntry,
  todayPlanMeals,
  unlogMeal,
  updateFoodEntry,
  updateMealPlan,
  updateProfile,
} from '../lib/appState.js';
import { addDays, parseDateKey, toDateKey } from '../lib/dates.js';
import { formatPortion } from '../lib/portions.js';
import CalorieRing from './CalorieRing.jsx';
import HouseholdPicker, { householdLabel } from './HouseholdPicker.jsx';
import AddFood from './AddFood.jsx';

function dayLabel(dateKey) {
  const today = toDateKey(new Date());
  if (dateKey === today) {
    return 'Today';
  }
  if (dateKey === addDays(today, -1)) {
    return 'Yesterday';
  }
  return parseDateKey(dateKey).toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' });
}

export default function Food() {
  const [params] = useSearchParams();
  const [profile, setProfile] = useState(getProfile());
  const [planIds, setPlanIds] = useState(getMealPlan());
  const [tick, setTick] = useState(0);
  const [openRecipe, setOpenRecipe] = useState(params.get('recipe') || '');
  const [logDate, setLogDate] = useState(toDateKey(new Date()));
  const [adding, setAdding] = useState(false);
  const [replaceMealId, setReplaceMealId] = useState('');
  const [editingId, setEditingId] = useState('');
  const addRef = useRef(null);
  const plan = todayPlanMeals();
  const targets = calcTargets(profile);
  const todayKey = toDateKey(new Date());
  const eatenItems = foodForDate(logDate);
  const todayItems = foodForDate(todayKey);
  const dayTotals = sumFoodEntries(eatenItems);
  const eaten = dayTotals;
  const loggedIds = new Set(todayItems.map((item) => item.mealId).filter(Boolean));
  const replacedIds = new Set(todayItems.map((item) => item.replacedMealId).filter(Boolean));
  const household = familyTotals(plan.totals, profile);
  const householdServings = {
    adultServings: profile.adultServings,
    littleKidServings: profile.littleKidServings,
  };

  const grocery = useMemo(() => buildGroceryList(
    [plan.meals.breakfast, plan.meals.lunch, plan.meals.snack, plan.meals.dinner],
    householdServings,
  ), [plan, profile, tick]);

  const refresh = () => setTick((n) => n + 1);

  useEffect(() => {
    if (adding && addRef.current) {
      addRef.current.scrollIntoView({ block: 'start' });
    }
  }, [adding, replaceMealId]);

  const swap = (slot, id) => {
    const next = updateMealPlan({ [slot]: id });
    setPlanIds(next);
    refresh();
  };

  const saveHousehold = (patch) => {
    const next = updateProfile({ ...profile, ...patch });
    setProfile(next);
    refresh();
  };

  const markEaten = (meal) => {
    if (loggedIds.has(meal.id)) {
      unlogMeal(todayKey, meal.id);
    } else {
      getFoodLog()
        .filter((item) => item.date === todayKey && item.replacedMealId === meal.id)
        .forEach((item) => removeFoodEntry(item.id));
      logFood({
        date: todayKey,
        mealId: meal.id,
        name: meal.name,
        quantity: 1,
        unit: 'serving',
        source: 'plan',
        ...meal.macros,
      });
    }
    setLogDate(todayKey);
    refresh();
  };

  const openAdd = (mealId = '') => {
    setReplaceMealId(mealId);
    setAdding(true);
  };

  const saveEdit = (entry, quantity) => {
    const currentQty = entry.quantity || 1;
    const macros = scaleFoodMacros({
      calories: entry.calories / currentQty,
      protein: entry.protein / currentQty,
      carbs: entry.carbs / currentQty,
      fat: entry.fat / currentQty,
    }, quantity);
    updateFoodEntry(entry.id, { quantity, ...macros });
    setEditingId('');
    refresh();
  };

  return (
    <div className="page">
      <div className="kicker">Food</div>
      <h1>Today's plates</h1>
      <p className="muted">Log the suggested meals, or add what you actually ate. Totals include every logged item.</p>

      <article className="card">
        <h2>Who is eating</h2>
        <HouseholdPicker profile={profile} onChange={saveHousehold} />
        <p className="muted">Cook totals for {householdLabel(profile)} are {household.calories} kcal. Your own planned day stays {plan.totals.calories} kcal and {formatMacro(plan.totals.protein)} g protein. Targets are {targets.calories} kcal and {targets.protein} g protein.</p>
      </article>

      <article className="card food-summary">
        <CalorieRing left={Math.max(0, targets.calories - eaten.calories)} total={targets.calories} eaten={eaten.calories} />
        <p className="muted" style={{ width: '100%', margin: 0 }}>{dayLabel(logDate)} logged: {eaten.calories} kcal</p>
        <div className="macro-bars" style={{ flex: 1 }}>
          <div>Protein {formatMacro(eaten.protein)} / {targets.protein} g<div className="bar"><i style={{ width: `${Math.min(100, (eaten.protein / targets.protein) * 100)}%` }} /></div></div>
          <div>Carbohydrates {formatMacro(eaten.carbs)} / {targets.carbs} g<div className="bar mint"><i style={{ width: `${Math.min(100, (eaten.carbs / targets.carbs) * 100)}%` }} /></div></div>
          <div>Fat {formatMacro(eaten.fat)} / {targets.fat} g<div className="bar gold"><i style={{ width: `${Math.min(100, (eaten.fat / targets.fat) * 100)}%` }} /></div></div>
        </div>
      </article>

      <article className="card" id="food-log">
        <div className="add-food-head">
          <h2>Food log</h2>
          <button className="btn btn-primary add-food-btn" type="button" onClick={() => openAdd()}>Add food</button>
        </div>
        <div className="date-switch">
          <button className="btn btn-ghost" type="button" onClick={() => setLogDate(addDays(logDate, -1))}>Previous day</button>
          <b>{dayLabel(logDate)}</b>
          <button className="btn btn-ghost" type="button" disabled={logDate >= todayKey} onClick={() => setLogDate(addDays(logDate, 1))}>Next day</button>
        </div>
        <p className="muted">{dayTotals.calories} kcal · {formatMacro(dayTotals.protein)} g protein · {formatMacro(dayTotals.carbs)} g carbohydrates · {formatMacro(dayTotals.fat)} g fat</p>
        {eatenItems.length === 0 && <p className="muted">Nothing logged for this day yet.</p>}
        <ul className="list-plain log-list">
          {eatenItems.map((entry) => (
            <li key={entry.id}>
              <b>{entry.name}</b>
              <span>{formatFoodPortion(entry.quantity || 1, entry.unit || 'serving')} · {entry.calories} kcal · {formatMacro(entry.protein)} g protein · {formatMacro(entry.carbs)} g carbohydrates · {formatMacro(entry.fat)} g fat</span>
              {editingId === entry.id ? (
                <div className="btn-row">
                  <button className="btn btn-ghost" type="button" onClick={() => saveEdit(entry, Math.max(0.25, (entry.quantity || 1) - (entry.unit === 'count' ? 1 : 0.5)))}>Smaller</button>
                  <button className="btn btn-primary" type="button" onClick={() => saveEdit(entry, (entry.quantity || 1) + (entry.unit === 'count' ? 1 : 0.5))}>Larger</button>
                </div>
              ) : (
                <div className="btn-row">
                  <button className="btn btn-ghost" type="button" onClick={() => setEditingId(entry.id)}>Edit portion</button>
                  <button className="btn btn-ghost" type="button" onClick={() => { removeFoodEntry(entry.id); refresh(); }}>Remove</button>
                </div>
              )}
            </li>
          ))}
        </ul>
      </article>

      {adding && (
        <div ref={addRef} className="add-food-anchor">
        <AddFood
          date={logDate}
          replaceMealId={replaceMealId}
          meals={['breakfast', 'lunch', 'snack', 'dinner'].map((slot) => ({ ...plan.meals[slot], slot }))}
          onClose={() => { setAdding(false); setReplaceMealId(''); }}
          onLogged={() => { setAdding(false); setReplaceMealId(''); refresh(); }}
        />
        </div>
      )}

      {['breakfast', 'lunch', 'snack', 'dinner'].map((slot) => {
        const meal = plan.meals[slot];
        const cookAmounts = scaleIngredientsForHousehold(meal.ingredients, householdServings);
        const expanded = openRecipe === meal.id;
        const logged = loggedIds.has(meal.id);
        const replaced = replacedIds.has(meal.id);
        return (
          <article className="card food-card" key={slot}>
            <div className="kicker">{slot}</div>
            <h2>{meal.name}</h2>
            <p className="muted">Your serving</p>
            <div className="macro-grid">
              <p className="muted"><span>Calories</span><b>{meal.macros.calories} kcal</b></p>
              <p className="muted"><span>Protein</span><b>{formatMacro(meal.macros.protein)} g</b></p>
              <p className="muted"><span>Carbohydrates</span><b>{formatMacro(meal.macros.carbs)} g</b></p>
              <p className="muted"><span>Fat</span><b>{formatMacro(meal.macros.fat)} g</b></p>
            </div>
            {replaced && <p className="muted">A different food was logged in place of this meal.</p>}
            <div className="btn-row food-actions">
              <button className="btn btn-ghost" type="button" onClick={() => setOpenRecipe(expanded ? '' : meal.id)}>
                {expanded ? 'Hide recipe' : 'Recipe'}
              </button>
              <button className="btn btn-primary" type="button" onClick={() => markEaten(meal)}>
                {logged ? 'Undo log' : replaced ? 'Log planned meal' : 'Log eaten'}
              </button>
            </div>
            <button className="btn btn-ghost" type="button" style={{ width: '100%', marginTop: 8 }} onClick={() => openAdd(meal.id)}>
              Ate something else
            </button>
            {expanded && (
              <div className="inline-recipe">
                <p className="muted">Cook these amounts for {householdLabel(profile)}</p>
                <ul className="list-plain">
                  {cookAmounts.map((ingredient) => (
                    <li key={ingredient.name}>{formatPortion(ingredient)}</li>
                  ))}
                </ul>
                <h3>Quick steps</h3>
                <ol className="cue-list">
                  {meal.recipe.map((step) => <li key={step}>{step}</li>)}
                </ol>
              </div>
            )}
            <div className="field" style={{ marginTop: 10, marginBottom: 0 }}>
              <label htmlFor={`swap-${slot}`}>Swap {slot}</label>
              <select id={`swap-${slot}`} className="select" value={planIds[slot]} onChange={(e) => swap(slot, e.target.value)}>
                {getSlotAlternatives(slot).map((option) => (
                  <option key={option.id} value={option.id}>{option.name}</option>
                ))}
              </select>
            </div>
          </article>
        );
      })}

      <article className="card">
        <h2>Household grocery list</h2>
        <p className="muted">Same totals as the recipes, scaled for {householdLabel(profile)}.</p>
        <ul className="list-plain">
          {grocery.map((item) => <li key={`${item.name}-${item.unit}`}>{item.display}</li>)}
        </ul>
      </article>
    </div>
  );
}
