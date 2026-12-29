import React, { useEffect, useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { getExerciseById } from '../data/exercises.js';
import { generateWorkout, getSwap, suggestedLoad } from '../lib/workoutGenerator.js';
import { addHistory, getActiveSession, getHistory, getProfile, getReadiness, setActiveSession } from '../lib/appState.js';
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
    return `${count} of ${item.reps}${item.tracking === 'reps-each-side' ? ' each side' : ''}`;
  }
  if (item.seconds) {
    return `${count} of ${item.seconds}s`;
  }
  return count;
}

function formatClock(total) {
  const value = Math.max(0, Number(total) || 0);
  const minutes = Math.floor(value / 60);
  const seconds = String(value % 60).padStart(2, '0');
  return `${minutes}:${seconds}`;
}

function phaseInfo(session, queue) {
  const warmupCount = session.mode === 'block-2' ? 0 : session.workout.warmup.length;
  const mainCount = session.mode === 'block-1'
    ? session.workout.blocks[0].exercises.length
    : session.mode === 'block-2'
      ? session.workout.blocks[1].exercises.length
      : session.workout.main.length;
  if (session.index < warmupCount) {
    return { label: 'Warmup', current: session.index + 1, total: warmupCount };
  }
  if (session.index < warmupCount + mainCount) {
    return { label: 'Main', current: session.index - warmupCount + 1, total: mainCount };
  }
  const coolTotal = Math.max(1, queue.length - warmupCount - mainCount);
  return { label: 'Cooldown', current: session.index - warmupCount - mainCount + 1, total: coolTotal };
}

function workSecondsFor(item) {
  return item?.seconds ? Number(item.seconds) : 0;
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
        if (!prev || prev.paused || prev.phase !== 'work') {
          return prev;
        }
        const item = flatten(prev.workout, prev.mode)[prev.index];
        const nextSession = {
          ...prev,
          elapsedMs: Date.now() - prev.startedAt,
          restRemaining: prev.restRemaining > 0 ? prev.restRemaining - 1 : 0,
          workRemaining: prev.restRemaining > 0
            ? prev.workRemaining
            : (prev.workRemaining > 0 ? prev.workRemaining - 1 : 0),
        };
        if (!item?.seconds) {
          nextSession.workRemaining = 0;
        }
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
      persist({
        logs,
        setIndex: session.setIndex + 1,
        restRemaining: current.restSec || 45,
        workRemaining: workSecondsFor(current),
      });
    } else if (session.index + 1 < queue.length) {
      const upcoming = queue[session.index + 1];
      persist({
        logs,
        index: session.index + 1,
        setIndex: 0,
        restRemaining: current.restSec || 20,
        workRemaining: workSecondsFor(upcoming),
      });
    } else {
      persist({ logs, phase: 'done', restRemaining: 0, workRemaining: 0 });
    }
  };

  const timedHold = Boolean(current.seconds);
  const holdLocked = timedHold && session.restRemaining <= 0 && (session.workRemaining ?? workSecondsFor(current)) > 0;

  const logSet = () => {
    if (holdLocked) {
      return;
    }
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
      const upcoming = queue[session.index + 1];
      persist({
        index: session.index + 1,
        setIndex: 0,
        restRemaining: 0,
        workRemaining: workSecondsFor(upcoming),
      });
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
      seconds: swap.tracking === 'seconds' ? (item.seconds || 40) : null,
      reps: swap.tracking === 'seconds' ? null : (item.reps || 10),
      tracking: swap.tracking,
      suggestedLoad: suggestedLoad(
        swap,
        profile,
        session.workout.weekIndex || 0,
        3,
        session.workout.intensity,
      ),
    } : item));
    workout.warmup = replace(workout.warmup);
    workout.main = replace(workout.main);
    workout.cooldown = replace(workout.cooldown);
    workout.blocks = workout.blocks.map((block) => ({ ...block, exercises: replace(block.exercises) }));
    persist({
      workout,
      workRemaining: swap.tracking === 'seconds' ? (current.seconds || 40) : 0,
    });
  };

  const finish = () => {
    addHistory({
      date: toDateKey(new Date()),
      title: session.workout.title,
      minutes: Math.max(1, Math.round((session.elapsedMs || 0) / 60000)),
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
      <div className="page no-tabs session-gate">
        <div className="kicker">{session.workout.title}</div>
        <h1>Knee check</h1>
        <p className="muted">Rate knee discomfort before you start. This stays on your device.</p>
        <input className="range" type="range" min="0" max="10" value={session.kneeBefore} onChange={(e) => persist({ kneeBefore: Number(e.target.value) })} />
        <p><b>{session.kneeBefore}</b> / 10</p>
        {profile.dizzinessCare && <div className="banner">Stand up slowly, sip water, and breathe out as you lift.</div>}
        {session.kneeBefore >= 4 && (
          <div className="banner">Knee discomfort is elevated, so this session will stay lighter and swaps stay ready.</div>
        )}
        <button
          className="btn btn-primary"
          type="button"
          onClick={() => {
            const readiness = { ...getReadiness(), kneePain: session.kneeBefore };
            const workout = session.kneeBefore >= 4
              ? generateWorkout({
                date: session.workout.date,
                profile: { ...profile, pelvicEase: readiness.pelvicEase || profile.pelvicEase },
                readiness,
                history: getHistory(),
              })
              : session.workout;
            const nextQueue = flatten(workout, session.mode);
            persist({
              workout,
              phase: 'work',
              startedAt: Date.now(),
              elapsedMs: 0,
              workRemaining: workSecondsFor(nextQueue[0]),
              restRemaining: 0,
            });
          }}
        >
          Start warmup
        </button>
        <Link className="btn btn-ghost" to="/train" style={{ marginTop: 10, width: '100%' }}>Back to Train</Link>
      </div>
    );
  }

  if (session.phase === 'done') {
    return (
      <div className="page no-tabs session-gate">
        <div className="kicker">{session.workout.title}</div>
        <h1>Session complete</h1>
        <p>Nice work. You stopped short of grinding failure, which is the point.</p>
        <article className="card">
          <p><b>{Object.values(session.logs || {}).reduce((sum, list) => sum + list.length, 0)}</b> {Object.values(session.logs || {}).reduce((sum, list) => sum + list.length, 0) === 1 ? 'set' : 'sets'} logged</p>
          <p className="muted">{Math.max(1, Math.round((session.elapsedMs || Date.now() - session.startedAt) / 60000))} min on the clock</p>
          <p className="muted">Knee before: {session.kneeBefore} / 10</p>
          <p className="muted">The full set log is saved on Progress.</p>
        </article>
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
  const phase = phaseInfo(session, queue);
  const resting = session.restRemaining > 0;
  const timed = Boolean(current.seconds);
  const workLeft = session.workRemaining ?? workSecondsFor(current);
  const clock = resting ? session.restRemaining : (timed ? workLeft : 0);
  const clockLabel = resting ? 'Rest' : timed ? 'Hold' : 'Set';
  const currentTarget = current.reps
    ? `${current.reps} reps${current.tracking === 'reps-each-side' ? ' each side' : ''}`
    : `${current.seconds} seconds`;

  return (
    <div className={`session-shell ${session.paused ? 'is-paused' : ''}`}>
      <div className="workout-head">
        <Link className="btn btn-ghost" to="/">Home</Link>
        <strong>{phase.label} · {phase.current} of {phase.total}</strong>
        <button className="btn btn-ghost" type="button" onClick={() => persist({ paused: !session.paused })}>
          {session.paused ? 'Resume' : 'Pause'}
        </button>
      </div>
      <div className="progress-track"><i style={{ width: `${progress}%` }} /></div>

      <div className="session-body">
        {session.paused && <div className="banner">Paused. The session is saved if you need to step away.</div>}

        <article className="card timer-hero">
          <div>
            <div className="kicker">{clockLabel}</div>
            <div className="hero-clock">{resting || timed ? formatClock(clock) : currentTarget}</div>
            <p className="muted">Set {session.setIndex + 1} of {current.sets} · {currentTarget}</p>
            <p className="muted">{current.suggestedLoad}</p>
            {resting && <p className="muted">Rest, then start this move.</p>}
          </div>
          {resting && (
            <button className="btn btn-ghost" type="button" onClick={() => persist({ restRemaining: 0 })}>Skip rest</button>
          )}
          {!resting && timed && workLeft > 0 && !session.paused && (
            <button className="btn btn-ghost" type="button" onClick={() => persist({ workRemaining: 0 })}>Finish hold early</button>
          )}
        </article>

        <article className="card">
          <Figure poseKey={current.pose || record?.pose} exerciseId={current.exerciseId} label={current.name} />
          <h1>{current.name}</h1>
          <p>{(current.cues || record?.cues || [])[0]}</p>
        </article>

        <div className="set-row" style={{ gridTemplateColumns: `repeat(${Math.min(current.sets, 4)}, 1fr)` }}>
          {Array.from({ length: current.sets }).map((_, i) => (
            <button
              key={i}
              type="button"
              className={`set-btn ${i < session.setIndex ? 'done' : ''} ${i === session.setIndex ? 'now' : ''}`}
              disabled={session.paused || i !== session.setIndex || resting || holdLocked}
              onClick={() => { if (i === session.setIndex && !session.paused && !resting) logSet(); }}
            >
              Set {i + 1}
              <br />
              {i < session.setIndex ? 'Done' : current.reps ? `${current.reps}${current.tracking === 'reps-each-side' ? '/side' : ''}` : `${current.seconds}s`}
            </button>
          ))}
        </div>

        {next && (
          <article className="card next-preview">
            <div>
              <strong>Next: {next.name}</strong>
              <div className="muted">{setLabel(next)} · {next.suggestedLoad}</div>
            </div>
            <Link className="btn btn-ghost" to={`/form/${next.exerciseId}`}>Preview</Link>
          </article>
        )}
      </div>

      <div className="session-dock">
        <div className="btn-row">
          <Link className="btn btn-ghost" to={`/form/${current.exerciseId}`}>Form guide</Link>
          <button className="btn btn-primary" type="button" onClick={logSet} disabled={session.paused || resting || holdLocked}>
            {resting ? 'Resting' : holdLocked ? `Hold ${formatClock(workLeft)}` : timed ? 'Log hold and rest' : 'Log set and rest'}
          </button>
        </div>
        <div className="btn-row">
          <button className="btn btn-mint" type="button" onClick={swapMove} disabled={session.paused}>Swap move</button>
          <button className="btn btn-ghost" type="button" onClick={skipMove} disabled={session.paused}>Skip move</button>
        </div>
      </div>
    </div>
  );
}
