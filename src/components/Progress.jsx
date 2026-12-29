import React from 'react';
import { getHistory, streakFromHistory } from '../lib/appState.js';

export default function Progress() {
  const history = getHistory().slice().reverse();
  const streak = streakFromHistory();

  return (
    <div className="page">
      <div className="kicker">Progress</div>
      <h1>Your training log</h1>
      <div className="stat-row">
        <div className="stat"><b>{streak}</b><span>day streak</span></div>
        <div className="stat"><b>{history.length}</b><span>sessions</span></div>
        <div className="stat"><b>{history[0]?.minutes || 0}</b><span>minutes</span></div>
      </div>
      {history.length === 0 && <article className="card"><p>No sessions saved yet. Finish a guided workout to start the log.</p></article>}
      {history.map((item) => (
        <article className="card" key={`${item.date}-${item.title}`}>
          <div className="kicker">{item.date}</div>
          <h2>{item.title}</h2>
          <p className="muted">
            {item.minutes} min · {item.intensity} · knee {item.kneeBefore} to {item.kneeAfter}
            {item.logs ? ` · ${Object.values(item.logs).reduce((sum, list) => sum + list.length, 0)} ${Object.values(item.logs).reduce((sum, list) => sum + list.length, 0) === 1 ? 'set' : 'sets'}` : ''}
          </p>
        </article>
      ))}
    </div>
  );
}
