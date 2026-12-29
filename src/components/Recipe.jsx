import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { getMealById } from '../data/meals.js';
import { formatPortion } from '../lib/portions.js';

export default function Recipe() {
  const { mealId } = useParams();
  const meal = getMealById(mealId);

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
        <svg viewBox="0 0 300 140" className="figure-stage" role="img" aria-label={`${meal.name} plate`}>
          <rect width="300" height="140" rx="18" fill="#F7F1E8" />
          <ellipse cx="150" cy="78" rx="88" ry="36" fill="#fffdf9" stroke="#eadfce" />
          <ellipse cx="118" cy="74" rx="28" ry="16" fill="#d4eadf" />
          <ellipse cx="168" cy="70" rx="24" ry="14" fill="#f0c9a0" />
          <ellipse cx="150" cy="90" rx="34" ry="12" fill="#fadadd" />
        </svg>
        <p>{meal.macros.calories} kcal · protein {meal.macros.protein} g · carbs {meal.macros.carbs} g · fat {meal.macros.fat} g</p>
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
