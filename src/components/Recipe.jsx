import React, { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { getMealById } from '../data/meals.js';
import { getProfile, todayPlanMeals, updateProfile } from '../lib/appState.js';
import { formatPortion } from '../lib/portions.js';
import { familyTotals, formatMacro } from '../lib/nutrition.js';
import { scaleIngredientsForHousehold } from '../lib/householdPortions.js';
import HouseholdPicker, { householdLabel } from './HouseholdPicker.jsx';

export default function Recipe() {
  const { mealId } = useParams();
  const [profile, setProfile] = useState(getProfile());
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

  const household = {
    adultServings: profile.adultServings,
    littleKidServings: profile.littleKidServings,
  };
  const cookAmounts = scaleIngredientsForHousehold(meal.ingredients, household);
  const householdMacros = familyTotals(meal.macros, household);

  const saveHousehold = (patch) => {
    setProfile(updateProfile(patch));
  };

  return (
    <div className="page recipe-page">
      <Link className="btn btn-ghost" to="/food">Back to Food</Link>
      <div className="kicker">{meal.slot}</div>
      <h1>{meal.name}</h1>

      <article className="card">
        <h2>Who is eating</h2>
        <HouseholdPicker profile={profile} onChange={saveHousehold} />
        <p className="muted">Amounts below are the full recipe for {householdLabel(profile)}. Little-kid plates use about half of one adult serving.</p>
      </article>

      <article className="card">
        <h2>Your serving</h2>
        <div className="macro-grid">
          <p className="muted"><span>Calories</span><b>{meal.macros.calories} kcal</b></p>
          <p className="muted"><span>Protein</span><b>{formatMacro(meal.macros.protein)} g</b></p>
          <p className="muted"><span>Carbohydrates</span><b>{formatMacro(meal.macros.carbs)} g</b></p>
          <p className="muted"><span>Fat</span><b>{formatMacro(meal.macros.fat)} g</b></p>
        </div>
        <p className="muted" style={{ marginTop: 10 }}>Household cook total: {householdMacros.calories} kcal and {formatMacro(householdMacros.protein)} g protein.</p>
      </article>

      <article className="card">
        <h2>Cook these amounts</h2>
        <ul className="list-plain">
          {cookAmounts.map((ingredient) => (
            <li key={ingredient.name}>{formatPortion(ingredient)}</li>
          ))}
        </ul>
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
