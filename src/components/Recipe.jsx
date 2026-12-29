import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { getMealById } from '../data/meals.js';
import { todayPlanMeals } from '../lib/appState.js';
import { formatPortion } from '../lib/portions.js';
import { formatMacro } from '../lib/nutrition.js';
import MealArt from './MealArt.jsx';

export default function Recipe() {
  const { mealId } = useParams();
  const base = getMealById(mealId);
  const plan = todayPlanMeals();
  const planned = Object.values(plan.meals).find((meal) => meal.id === mealId);
  const meal = planned || base;

  if (!meal) {
    return (
      <div className="page">
        <h1>Recipe not found</h1>
        <Link to="/food">Back to Food</Link>
      </div>
    );
  }

  return (
    <div className="page">
      <Link className="btn btn-ghost" to="/food">Food</Link>
      <div className="kicker">{meal.slot}</div>
      <h1>{meal.name}</h1>
      <article className="card">
        <MealArt meal={meal} />
        <p className="macro-line">{meal.macros.calories} kcal</p>
        <p className="muted macro-line">Protein {formatMacro(meal.macros.protein)} g</p>
        <p className="muted macro-line">Carbohydrates {formatMacro(meal.macros.carbs)} g</p>
        <p className="muted macro-line">Fat {formatMacro(meal.macros.fat)} g</p>
      </article>
      <article className="card">
        <h2>Portions for one adult</h2>
        <ul className="list-plain">
          {meal.ingredients.map((ingredient) => (
            <li key={ingredient.name}>{formatPortion(ingredient)}</li>
          ))}
        </ul>
        <p className="muted">Little kids: about half of these amounts.</p>
      </article>
      <article className="card">
        <h2>Quick steps</h2>
        <ol className="cue-list">
          {meal.recipe.map((step) => <li key={step}>{step}</li>)}
        </ol>
      </article>
    </div>
  );
}
