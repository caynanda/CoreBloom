import React, { useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { WEEK_SPLIT, generateWorkout } from '../lib/workoutGenerator.js';
import { splitIndexForDate, toDateKey } from '../lib/dates.js';
import { getHistory, getProfile, getReadiness, setActiveSession } from '../lib/appState.js';

export default function Train() {
  const navigate = useNavigate();
  const profile = getProfile();
  const today = toDateKey(new Date());
  const readiness = getReadiness();
  const workout = useMemo(() => generateWorkout({
    date: today,
    profile: { ...profile, pelvicEase: readiness.pelvicEase || profile.pelvicEase },
    readiness,
    history: getHistory(),
  }), [today, profile, readiness]);
  const [mode, setMode] = useState('full');
  const splitIndex = splitIndexForDate(today, profile.programStartDate);

  const start = () => {
    setActiveSession({
      workout,
      mode,
      phase: 'ready',
      index: 0,
      setIndex: 0,
      logs: {},
      restRemaining: 0,
      paused: false,
      startedAt: Date.now(),
      elapsedMs: 0,
      kneeBefore: readiness.kneePain || 0,
      kneeAfter: null,
    });
    navigate('/session');
  };

  return (
    <div className="page">
      <div className="kicker">Train</div>
      <h1>{workout.title}</h1>
      <p className="muted">{Math.round(workout.estimatedMinutes)} minutes, including warmup and cooldown. Hard days build muscle. Lighter days keep the daily habit and still fill the clock.</p>

      <div className="week-strip">
        {WEEK_SPLIT.map((day, index) => (
          <div key={day.id} className={`week-day ${day.intensity} ${index === splitIndex ? 'today' : ''}`}>
            {['D1', 'D2', 'D3', 'D4', 'D5', 'D6', 'D7'][index]}
          </div>
        ))}
      </div>

      <article className="card">
        <h2>Session shape</h2>
        <p>Warmup, two working blocks, then cooldown. You can split the day if a child needs you.</p>
        <label className="toggle"><span>Full session</span><input type="radio" checked={mode === 'full'} onChange={() => setMode('full')} /></label>
        <label className="toggle"><span>Block 1 only</span><input type="radio" checked={mode === 'block-1'} onChange={() => setMode('block-1')} /></label>
        <label className="toggle"><span>Block 2 only</span><input type="radio" checked={mode === 'block-2'} onChange={() => setMode('block-2')} /></label>
      </article>

      <article className="card">
        <h2>Today's moves</h2>
        {[...workout.warmup, ...workout.main, ...workout.cooldown].map((item, index) => (
          <div className="toggle" key={`${item.exerciseId}-${index}`}>
            <span>{item.name}</span>
            <Link className="btn btn-ghost" to={`/form/${item.exerciseId}`}>Form</Link>
          </div>
        ))}
      </article>

      <button className="btn btn-primary" type="button" onClick={start}>Begin guided session</button>
    </div>
  );
}
