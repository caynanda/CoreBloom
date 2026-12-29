import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { WEEK_SPLIT, generateWorkout } from '../lib/workoutGenerator.js';
import { calcTargets } from '../lib/nutrition.js';
import { splitIndexForDate, toDateKey } from '../lib/dates.js';
import {
  foodForDate,
  getActiveSession,
  getHistory,
  getProfile,
  getReadiness,
  saveReadiness,
  streakFromHistory,
  todayPlanMeals,
} from '../lib/appState.js';
import { Disclaimer } from './Layout.jsx';

export default function Home() {
  const profile = getProfile();
  const today = toDateKey(new Date());
  const [readiness, setReadiness] = useState(getReadiness());
  const history = getHistory();
  const session = getActiveSession();
  const plan = todayPlanMeals();
  const targets = calcTargets(profile);
  const eaten = foodForDate().reduce((sum, item) => sum + (item.calories || 0), 0);
  const workout = useMemo(() => generateWorkout({
    date: today,
    profile: { ...profile, pelvicEase: readiness.pelvicEase || profile.pelvicEase },
    readiness,
    history,
  }), [today, profile, readiness, history]);

  const hour = new Date().getHours();
  const hello = hour < 12 ? 'Good morning' : hour < 17 ? 'Good afternoon' : 'Good evening';
  const name = profile.name ? `, ${profile.name}` : '';
  const splitIndex = splitIndexForDate(today, profile.programStartDate);

  const updateReady = (patch) => {
    const next = { ...readiness, ...patch };
    setReadiness(next);
    saveReadiness(next);
  };

  return (
    <div className="page">
      <div className="hello">
        <h1>{hello}{name}.</h1>
        <p className="muted">Today is {workout.title.toLowerCase()}. Strength first, then a simple plate.</p>
      </div>

      <div className="stat-row">
        <div className="stat"><b>{streakFromHistory(history)}</b><span>day streak</span></div>
        <div className="stat"><b>{Math.round(workout.estimatedMinutes)}</b><span>min session</span></div>
        <div className="stat"><b>{Math.max(0, targets.calories - eaten)}</b><span>kcal left</span></div>
      </div>

      <article className="card">
        <div className="kicker">Today's workout</div>
        <h2>{workout.title}</h2>
        <p className="muted">{workout.cues[0]}</p>
        <div className="meta">
          <span className="pill">{Math.round(workout.estimatedMinutes)} min</span>
          <span className="pill mint">{workout.intensity}</span>
          <span className="pill">{workout.main.length} main moves</span>
        </div>
        {session ? (
          <Link className="btn btn-primary" to="/session" style={{ marginTop: 12 }}>Resume session</Link>
        ) : (
          <Link className="btn btn-primary" to="/train" style={{ marginTop: 12 }}>Start workout</Link>
        )}
      </article>

      <article className="card">
        <div className="kicker">Today's food</div>
        <h2>Repeatable family plates</h2>
        {['breakfast', 'lunch', 'snack', 'dinner'].map((slot) => (
          <div key={slot} className="toggle">
            <span><b>{plan.meals[slot].name}</b><br /><span className="muted">{slot}</span></span>
            <span className="pill">{plan.meals[slot].macros.calories} kcal</span>
          </div>
        ))}
        <Link className="btn btn-mint" to="/food" style={{ marginTop: 12 }}>Open today's meals</Link>
      </article>

      <div className="week-strip" aria-label="This week's rotation">
        {WEEK_SPLIT.map((day, index) => (
          <div key={day.id} className={`week-day ${day.intensity} ${index === splitIndex ? 'today' : ''}`}>
            {['D1', 'D2', 'D3', 'D4', 'D5', 'D6', 'D7'][index]}
            <div>{day.intensity === 'hard' ? 'Lift' : day.intensity === 'easy' ? 'Easy' : 'Mix'}</div>
          </div>
        ))}
      </div>

      <article className="card">
        <div className="kicker">Readiness</div>
        <h2>How is energy today?</h2>
        <div className="choice-grid">
          {[1, 2, 3, 4, 5].map((n) => (
            <button key={n} type="button" className={`choice ${readiness.energy === n ? 'on' : ''}`} onClick={() => updateReady({ energy: n })}>{n}</button>
          ))}
        </div>
        <label className="toggle">
          <span>Knee discomfort today: {readiness.kneePain} / 10</span>
          <input className="range" type="range" min="0" max="10" value={readiness.kneePain} onChange={(e) => updateReady({ kneePain: Number(e.target.value) })} />
        </label>
        <label className="toggle">
          <span>Use the lighter pelvic-comfort option</span>
          <input className="check" type="checkbox" checked={Boolean(readiness.pelvicEase)} onChange={(e) => updateReady({ pelvicEase: e.target.checked })} />
        </label>
      </article>

      {profile.postpartumCore && (
        <article className="card">
          <div className="kicker">Core check</div>
          <h2>Midline self-check</h2>
          <p className="muted">A short illustrated check for abdominal separation, plus what doming means.</p>
          <Link className="btn btn-ghost" to="/core-check">Open the self-check</Link>
        </article>
      )}

      <Disclaimer />
    </div>
  );
}
