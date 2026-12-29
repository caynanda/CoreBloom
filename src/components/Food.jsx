import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { calcTargets, familyTotals, formatMacro, getSlotAlternatives } from '../lib/nutrition.js';
import { buildGroceryList } from '../lib/grocery.js';
import { scaleIngredientsForHousehold } from '../lib/householdPortions.js';
import {
  foodForDate,
  getMealPlan,
  getProfile,
  logFood,
  todayPlanMeals,
  unlogMeal,
  updateMealPlan,
  updateProfile,
} from '../lib/appState.js';
import { toDateKey } from '../lib/dates.js';
import { formatPortion } from '../lib/portions.js';
import CalorieRing from './CalorieRing.jsx';
import HouseholdPicker, { householdLabel } from './HouseholdPicker.jsx';

export default function Food() {
  const [profile, setProfile] = useState(getProfile());
  const [planIds, setPlanIds] = useState(getMealPlan());
  const [tick, setTick] = useState(0);
  const plan = todayPlanMeals();
  const targets = calcTargets(profile);
  const eatenItems = foodForDate();
  const eaten = eatenItems.reduce((acc, item) => ({
    calories: acc.calories + (item.calories || 0),
    protein: acc.protein + (item.protein || 0),
    carbs: acc.carbs + (item.carbs || 0),
    fat: acc.fat + (item.fat || 0),
  }), { calories: 0, protein: 0, carbs: 0, fat: 0 });
  const loggedIds = new Set(eatenItems.map((item) => item.mealId).filter(Boolean));
  const household = familyTotals(plan.totals, profile);
  const householdServings = {
    adultServings: profile.adultServings,
    littleKidServings: profile.littleKidServings,
  };

  const grocery = useMemo(() => buildGroceryList(
    [plan.meals.breakfast, plan.meals.lunch, plan.meals.snack, plan.meals.dinner],
    householdServings,
  ), [plan, profile, tick]);

  const swap = (slot, id) => {
    const next = updateMealPlan({ [slot]: id });
    setPlanIds(next);
    setTick((n) => n + 1);
  };

  const saveHousehold = (patch) => {
    const next = updateProfile({ ...profile, ...patch });
    setProfile(next);
    setTick((n) => n + 1);
  };

  const markEaten = (meal) => {
    const date = toDateKey(new Date());
    if (loggedIds.has(meal.id)) {
      unlogMeal(date, meal.id);
    } else {
      logFood({
        date,
        mealId: meal.id,
        name: meal.name,
        ...meal.macros,
      });
    }
    setTick((n) => n + 1);
  };

  return (
    <div className="page">
      <div className="kicker">Food</div>
      <h1>Today's plates</h1>
      <p className="muted">Your serving stays on the plate. Recipe amounts and the grocery list follow everyone eating.</p>

      <article className="card">
        <h2>Who is eating</h2>
        <HouseholdPicker profile={profile} onChange={saveHousehold} />
        <p className="muted">Cook totals for {householdLabel(profile)} are {household.calories} kcal. Your own planned day stays {plan.totals.calories} kcal and {formatMacro(plan.totals.protein)} g protein. Targets are {targets.calories} kcal and {targets.protein} g protein.</p>
      </article>

      <article className="card food-summary">
        <CalorieRing left={Math.max(0, targets.calories - eaten.calories)} total={targets.calories} eaten={eaten.calories} />
        <div className="macro-bars" style={{ flex: 1 }}>
          <div>Protein {formatMacro(eaten.protein)} / {targets.protein} g<div className="bar"><i style={{ width: `${Math.min(100, (eaten.protein / targets.protein) * 100)}%` }} /></div></div>
          <div>Carbohydrates {formatMacro(eaten.carbs)} / {targets.carbs} g<div className="bar mint"><i style={{ width: `${Math.min(100, (eaten.carbs / targets.carbs) * 100)}%` }} /></div></div>
          <div>Fat {formatMacro(eaten.fat)} / {targets.fat} g<div className="bar gold"><i style={{ width: `${Math.min(100, (eaten.fat / targets.fat) * 100)}%` }} /></div></div>
        </div>
      </article>

      {['breakfast', 'lunch', 'snack', 'dinner'].map((slot) => {
        const meal = plan.meals[slot];
        const cookAmounts = scaleIngredientsForHousehold(meal.ingredients, householdServings);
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
            <p className="muted" style={{ marginTop: 10 }}>Cook for {householdLabel(profile)}</p>
            <div className="portion-row" style={{ marginTop: 8 }}>
              {cookAmounts.map((ingredient) => (
                <span className="portion" key={ingredient.name}>{formatPortion(ingredient)}</span>
              ))}
            </div>
            <div className="btn-row food-actions">
              <Link className="btn btn-ghost" to={`/recipe/${meal.id}`}>Recipe</Link>
              <button className="btn btn-primary" type="button" onClick={() => markEaten(meal)}>
                {loggedIds.has(meal.id) ? 'Undo log' : 'Log eaten'}
              </button>
            </div>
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
