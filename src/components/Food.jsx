import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { calcTargets, getSlotAlternatives } from '../lib/nutrition.js';
import { buildGroceryList } from '../lib/grocery.js';
import {
  foodForDate,
  getMealPlan,
  getProfile,
  logFood,
  todayPlanMeals,
  updateMealPlan,
} from '../lib/appState.js';
import { toDateKey } from '../lib/dates.js';
import { formatPortion } from '../lib/portions.js';

export default function Food() {
  const profile = getProfile();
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

  const grocery = useMemo(() => buildGroceryList(
    [plan.meals.breakfast, plan.meals.lunch, plan.meals.snack, plan.meals.dinner],
    { adultServings: profile.adultServings, littleKidServings: profile.littleKidServings },
  ), [plan, profile, tick]);

  const swap = (slot, id) => {
    const next = updateMealPlan({ [slot]: id });
    setPlanIds(next);
    setTick((n) => n + 1);
  };

  const markEaten = (meal) => {
    logFood({
      date: toDateKey(new Date()),
      mealId: meal.id,
      name: meal.name,
      ...meal.macros,
    });
    setTick((n) => n + 1);
  };

  return (
    <div className="page">
      <div className="kicker">Food</div>
      <h1>Today's plates</h1>
      <p className="muted">Portions use cups and spoons. The daily template can stay the same every day.</p>

      <article className="card">
        <div className="stat-row" style={{ margin: 0 }}>
          <div className="stat"><b>{Math.max(0, targets.calories - eaten.calories)}</b><span>kcal left</span></div>
          <div className="stat"><b>{eaten.protein} g</b><span>protein eaten</span></div>
          <div className="stat"><b>{targets.protein} g</b><span>protein goal</span></div>
        </div>
        <div className="macro-bars" style={{ marginTop: 12 }}>
          <div>Protein {eaten.protein} / {targets.protein} g<div className="bar"><i style={{ width: `${Math.min(100, (eaten.protein / targets.protein) * 100)}%` }} /></div></div>
          <div>Carbs {eaten.carbs} / {targets.carbs} g<div className="bar mint"><i style={{ width: `${Math.min(100, (eaten.carbs / targets.carbs) * 100)}%` }} /></div></div>
          <div>Fat {eaten.fat} / {targets.fat} g<div className="bar gold"><i style={{ width: `${Math.min(100, (eaten.fat / targets.fat) * 100)}%` }} /></div></div>
        </div>
        <p className="muted">Target {targets.calories} kcal with a moderate deficit. This is not extreme restriction.</p>
      </article>

      {['breakfast', 'lunch', 'snack', 'dinner'].map((slot) => {
        const meal = plan.meals[slot];
        return (
          <article className="card" key={slot}>
            <div className="kicker">{slot}</div>
            <h2>{meal.name}</h2>
            <div className="portion-row">
              {meal.ingredients.map((ingredient) => (
                <span className="portion" key={ingredient.name}>{formatPortion(ingredient)}</span>
              ))}
            </div>
            <p className="muted">{meal.macros.calories} kcal · P {meal.macros.protein} · C {meal.macros.carbs} · F {meal.macros.fat}</p>
            <p className="muted">Little-kid plate: about half of one adult serving.</p>
            <div className="field">
              <label htmlFor={`swap-${slot}`}>Swap {slot}</label>
              <select id={`swap-${slot}`} className="select" value={planIds[slot]} onChange={(e) => swap(slot, e.target.value)}>
                {getSlotAlternatives(slot).map((option) => (
                  <option key={option.id} value={option.id}>{option.name}</option>
                ))}
              </select>
            </div>
            <div className="btn-row">
              <Link className="btn btn-ghost" to={`/recipe/${meal.id}`}>Recipe</Link>
              <button className="btn btn-primary" type="button" onClick={() => markEaten(meal)}>Log eaten</button>
            </div>
          </article>
        );
      })}

      <article className="card">
        <h2>Household grocery list</h2>
        <p className="muted">Scaled for {profile.adultServings} adult servings and {profile.littleKidServings} little-kid servings.</p>
        <ul className="list-plain">
          {grocery.map((item) => <li key={`${item.name}-${item.unit}`}>{item.display}</li>)}
        </ul>
      </article>
    </div>
  );
}
