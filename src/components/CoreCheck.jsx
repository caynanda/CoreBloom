import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Disclaimer } from './Layout.jsx';

export default function CoreCheck() {
  const [gap, setGap] = useState('unsure');

  return (
    <div className="page">
      <Link className="btn btn-ghost" to="/">Home</Link>
      <h1>Midline self-check</h1>
      <p className="muted">This is a general screen, not a diagnosis. Ask a clinician if you are unsure.</p>

      <article className="card">
        <svg viewBox="0 0 300 180" className="figure-stage" role="img" aria-label="Self-check illustration">
          <rect width="300" height="180" rx="18" fill="#F7F1E8" />
          <ellipse cx="150" cy="96" rx="70" ry="48" fill="#E2B089" />
          <path d="M150 52 v88" stroke="#C99572" strokeWidth="3" />
          <circle cx="150" cy="96" r="6" fill="#C99572" />
          <circle cx="132" cy="88" r="5" fill="#DB2777" />
          <circle cx="150" cy="78" r="5" fill="#DB2777" />
          <circle cx="168" cy="88" r="5" fill="#DB2777" />
          <text x="150" y="164" textAnchor="middle" fontSize="12" fill="#6f655e">Fingers above, at, and below the navel</text>
        </svg>
        <ol className="list-plain">
          <li>Lie on your back with knees bent.</li>
          <li>Place fingertips sideways at the midline, just above, at, and just below the navel.</li>
          <li>Lift your head a little, as if starting a crunch, and feel the gap and tension.</li>
          <li>Watch the midline. A ridge or cone pushing up is called doming.</li>
        </ol>
      </article>

      <article className="card">
        <h2>What did you feel?</h2>
        <label className="toggle"><span>A small gap, firm edges</span><input type="radio" checked={gap === 'small'} onChange={() => setGap('small')} /></label>
        <label className="toggle"><span>A wider or soft gap</span><input type="radio" checked={gap === 'wide'} onChange={() => setGap('wide')} /></label>
        <label className="toggle"><span>Not sure</span><input type="radio" checked={gap === 'unsure'} onChange={() => setGap('unsure')} /></label>
      </article>

      <article className="card">
        <h2>Doming and when to regress</h2>
        <p>Doming or coning means the midline pushes up or out while you brace or lift. If you see that, make the move smaller: shorter lever, slower breath, or return to dead bug breathing.</p>
        <p>Stay with breathing, bracing, bird dogs, dead bugs, and Pallof presses while postpartum core mode is on. Skip crunches and sit-ups in that mode.</p>
      </article>
      <Disclaimer />
    </div>
  );
}
