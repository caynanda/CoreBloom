import React, { useEffect, useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { getExerciseById } from '../data/exercises.js';
import { getSwap } from '../lib/workoutGenerator.js';
import { addHistory, getActiveSession, getProfile, setActiveSession } from '../lib/appState.js';
import { toDateKey } from '../lib/dates.js';
import Figure from './Figure.jsx';

function flatten(workout, mode) {
  if (mode === 'block-1') {
    return [...workout.warmup, ...workout.blocks[0].exercises];
  }
  if (mode === 'block-2') {
    return [...workout.blocks[1].exercises, ...workout.cooldown];
  }
  return [...workout.warmup, ...workout.main, ...workout.cooldown];
}

function setLabel(item) {
  const count = item.sets === 1 ? '1 set' : `${item.sets} sets`;
  if (item.reps) {
    return `${count} of ${item.reps}`;
  }
  if (item.seconds) {
    return `${count} of ${item.seconds}s`;
  }
  return count;
}

export default function WorkoutSession() {
  const navigate = useNavigate();
  const profile = getProfile();
  const [session, setSession] = useState(getActiveSession());
  const [kneeAfter, setKneeAfter] = useState(session?.kneeAfter ?? 0);

  const queue = useMemo(() => (session ? flatten(session.workout, session.mode) : []), [session]);
  const current = queue[session?.index || 0];
  const next = queue[(session?.index || 0) + 1];
  const record = current ? getExerciseById(current.exerciseId) : null;

  useEffect(() => {
    if (!session) {
      return undefined;
    }
    const id = setInterval(() => {
      setSession((prev) => {
        if (!prev || prev.paused) {
          return prev;
        }
        const nextSession = {
          ...prev,
          elapsedMs: Date.now() - prev.startedAt,
          restRemaining: prev.restRemaining > 0 ? prev.restRemaining - 1 : 0,
        };
        setActiveSession(nextSession);
        return nextSession;
      });
    }, 1000);
    return () => clearInterval(id);
  }, [session?.startedAt]);

  if (!session || !current) {
    return (
      <div className="page no-tabs">
        <h1>No active session</h1>
        <Link className="btn btn-primary" to="/train">Go to Train</Link>
      </div>
    );
  }

  const persist = (patch) => {
    const nextSession = { ...session, ...patch };
    setSession(nextSession);
    setActiveSession(nextSession);
  };

  const advance = (logs) => {
    if (session.setIndex + 1 < current.sets) {
      persist({ logs, setIndex: session.setIndex + 1, restRemaining: current.restSec || 45 });
    } else if (session.index + 1 < queue.length) {
      persist({ logs, index: session.index + 1, setIndex: 0, restRemaining: current.restSec || 30 });
    } else {
      persist({ logs, phase: 'done', restRemaining: 0 });
    }
  };

  const logSet = () => {
    const logs = { ...session.logs };
    const list = logs[current.exerciseId] ? logs[current.exerciseId].slice() : [];
    list.push({
      set: session.setIndex + 1,
      reps: current.reps || null,
      seconds: current.seconds || null,
      load: current.suggestedLoad,
    });
    logs[current.exerciseId] = list;
    advance(logs);
  };

  const skipMove = () => {
    if (session.index + 1 < queue.length) {
      persist({ index: session.index + 1, setIndex: 0, restRemaining: 0 });
    } else {
      persist({ phase: 'done' });
    }
  };

  const swapMove = () => {
    const swap = getSwap(current.exerciseId, profile);
    if (!swap) {
      return;
    }
    const workout = { ...session.workout };
    const replace = (list) => list.map((item) => (item.exerciseId === current.exerciseId ? {
      ...item,
      exerciseId: swap.id,
      name: swap.name,
      pose: swap.pose,
      cues: swap.cues,
    } : item));
    workout.warmup = replace(workout.warmup);
    workout.main = replace(workout.main);
    workout.cooldown = replace(workout.cooldown);
    workout.blocks = workout.blocks.map((block) => ({ ...block, exercises: replace(block.exercises) }));
    persist({ workout });
  };

  const finish = () => {
    addHistory({
      date: toDateKey(new Date()),
      title: session.workout.title,
      minutes: Math.round((session.elapsedMs || 0) / 60000),
      intensity: session.workout.intensity,
      logs: session.logs,
      kneeBefore: session.kneeBefore,
      kneeAfter,
    });
    setActiveSession(null);
    navigate('/progress');
  };

  if (session.phase === 'ready') {
    return (
      <div className="page no-tabs">
        <h1>Knee check</h1>
        <p className="muted">Rate knee discomfort before you start. This stays on your device.</p>
        <input className="range" type="range" min="0" max="10" value={session.kneeBefore} onChange={(e) => persist({ kneeBefore: Number(e.target.value) })} />
        <p><b>{session.kneeBefore}</b> / 10</p>
        {profile.dizzinessCare && <div className="banner">Stand up slowly, sip water, and breathe out as you lift.</div>}
        <button className="btn btn-primary" type="button" onClick={() => persist({ phase: 'work' })}>Start warmup</button>
      </div>
    );
  }

  if (session.phase === 'done') {
    return (
      <div className="page no-tabs">
        <h1>Session complete</h1>
        <p>Nice work. You stopped short of grinding failure, which is the point.</p>
        <label className="field">
          Knee discomfort after
          <input className="range" type="range" min="0" max="10" value={kneeAfter} onChange={(e) => setKneeAfter(Number(e.target.value))} />
        </label>
        <p><b>{kneeAfter}</b> / 10</p>
        <button className="btn btn-primary" type="button" onClick={finish}>Save and close</button>
      </div>
    );
  }

  const progress = ((session.index + session.setIndex / Math.max(1, current.sets)) / queue.length) * 100;

  return (
    <div className="session-shell">
      <div className="workout-head">
        <Link className="btn btn-ghost" to="/">Home</Link>
        <strong>{session.index + 1} of {queue.length}</strong>
        <button className="btn btn-ghost" type="button" onClick={() => persist({ paused: !session.paused })}>
          {session.paused ? 'Resume' : 'Pause'}
        </button>
      </div>
      <div className="progress-track"><i style={{ width: `${progress}%` }} /></div>

      <div className="session-body">
        {session.paused && <div className="banner">Paused. The session is saved if you need to step away.</div>}

        <article className="card">
          <Figure poseKey={current.pose || record?.pose} label={current.name} />
          <h1>{current.name}</h1>
          <p className="muted">
            {setLabel(current)}
            {' · '}
            {current.suggestedLoad}
          </p>
          <p>{(current.cues || record?.cues || [])[0]}</p>
        </article>

        <div className="set-row" style={{ gridTemplateColumns: `repeat(${Math.min(current.sets, 4)}, 1fr)` }}>
          {Array.from({ length: current.sets }).map((_, i) => (
            <button
              key={i}
              type="button"
              className={`set-btn ${i < session.setIndex ? 'done' : ''} ${i === session.setIndex ? 'now' : ''}`}
              disabled={session.paused || i !== session.setIndex}
              onClick={() => { if (i === session.setIndex && !session.paused) logSet(); }}
            >
              Set {i + 1}
              <br />
              {i < session.setIndex ? 'Done' : current.reps || `${current.seconds}s`}
            </button>
          ))}
        </div>

        <article className="card rest-card">
          <div>
            <strong>Rest timer</strong>
            <p className="muted">Breathe. Shake out. Stand slowly.</p>
          </div>
          <div className="rest-clock">{session.restRemaining > 0 ? `0:${String(session.restRemaining).padStart(2, '0')}` : 'Go'}</div>
        </article>

        {next && (
          <article className="card next-preview">
            <div>
              <strong>Next: {next.name}</strong>
              <div className="muted">{setLabel(next)}</div>
            </div>
            <Link className="btn btn-ghost" to={`/form/${next.exerciseId}`}>Preview</Link>
          </article>
        )}
      </div>

      <div className="session-dock">
        <div className="btn-row">
          <Link className="btn btn-ghost" to={`/form/${current.exerciseId}`}>Form guide</Link>
          <button className="btn btn-primary" type="button" onClick={logSet} disabled={session.paused}>Log set and rest</button>
        </div>
        <div className="btn-row">
          <button className="btn btn-mint" type="button" onClick={swapMove}>Swap move</button>
          <button className="btn btn-ghost" type="button" onClick={skipMove}>Skip move</button>
        </div>
      </div>
    </div>
  );
}
