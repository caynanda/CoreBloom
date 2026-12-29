import React, { useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { WEEK_SPLIT, generateWorkout } from '../lib/workoutGenerator.js';
import { consecutiveDateKeys, parseDateKey, splitIndexForDate, toDateKey } from '../lib/dates.js';
import { getActiveSession, getHistory, getProfile, getReadiness, setActiveSession } from '../lib/appState.js';

function MoveList({ title, items }) {
  return (
    <article className="card">
      <h2>{title}</h2>
      {items.map((item, index) => (
        <div className="toggle" key={`${item.exerciseId}-${index}`}>
          <span>
            <b>{item.name}</b>
            <br />
            <span className="muted">
              {item.sets} {item.sets === 1 ? 'set' : 'sets'}
              {item.reps ? ` of ${item.reps}${item.tracking === 'reps-each-side' ? ' each side' : ''}` : ''}
              {item.seconds ? ` of ${item.seconds}s` : ''}
            </span>
            <span className="muted load-line">{item.suggestedLoad}</span>
          </span>
          <Link className="btn btn-ghost" to={`/form/${item.exerciseId}`}>Form</Link>
        </div>
      ))}
    </article>
  );
}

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
  const active = getActiveSession();

  const start = () => {
    setActiveSession({
      workout,
      mode,
      phase: 'ready',
      index: 0,
      setIndex: 0,
      logs: {},
      restRemaining: 0,
      workRemaining: 0,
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
      <p className="muted">{Math.round(workout.estimatedMinutes)} minutes, including warmup and cooldown. {workout.main.length} main moves carry the session.</p>

      <div className="week-strip">
        {consecutiveDateKeys(today, 7).map((date) => {
          const index = splitIndexForDate(date, profile.programStartDate);
          const day = WEEK_SPLIT[index];
          const label = parseDateKey(date).toLocaleDateString('en-US', { weekday: 'short' });
          return (
            <div key={date} className={`week-day ${day.intensity} ${date === today ? 'today' : ''}`}>
              {label}
              <div>{day.intensity === 'hard' ? 'Lift' : day.intensity === 'easy' ? 'Easy' : 'Mix'}</div>
            </div>
          );
        })}
      </div>

      <article className="card">
        <h2>Session shape</h2>
        <p>Warmup, two working blocks, then cooldown. Split the day if you need to stop and come back later.</p>
        <label className="toggle"><span>Full session</span><input type="radio" checked={mode === 'full'} onChange={() => setMode('full')} /></label>
        <label className="toggle"><span>Block 1 only</span><input type="radio" checked={mode === 'block-1'} onChange={() => setMode('block-1')} /></label>
        <label className="toggle"><span>Block 2 only</span><input type="radio" checked={mode === 'block-2'} onChange={() => setMode('block-2')} /></label>
        {mode !== 'full' && (
          <p className="muted">A split block is shorter than the full session. Use it when you need to pause and come back later.</p>
        )}
        {active ? (
          <Link className="btn btn-primary" to="/session" style={{ marginTop: 12 }}>Resume session</Link>
        ) : (
          <button className="btn btn-primary" type="button" onClick={start} style={{ marginTop: 12 }}>Begin guided session</button>
        )}
      </article>

      <MoveList title="Warmup" items={workout.warmup} />
      <MoveList title="Main moves" items={workout.main} />
      <MoveList title="Cooldown" items={workout.cooldown} />

      {active ? (
        <Link className="btn btn-primary" to="/session">Resume session</Link>
      ) : (
        <button className="btn btn-primary" type="button" onClick={start}>Begin guided session</button>
      )}
    </div>
  );
}
