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
          <rect x="24" y="132" width="252" height="10" rx="3" fill="#C9D9C4" />
          <ellipse cx="48" cy="90" rx="13" ry="14" fill="#3B2A24" />
          <circle cx="52" cy="92" r="11" fill="#E2B089" />
          <path d="M66 108 L78 112 H156" stroke="#6F9B84" strokeWidth="18" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M156 116 L194 84 L220 126" fill="none" stroke="#3A4540" strokeWidth="11" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M156 120 L182 126 L220 130" fill="none" stroke="#2C3531" strokeWidth="9" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M84 106 L120 76" stroke="#E2B089" strokeWidth="7" strokeLinecap="round" />
          <circle cx="124" cy="74" r="4.5" fill="#DB2777" />
          <circle cx="136" cy="68" r="4.5" fill="#DB2777" />
          <circle cx="148" cy="74" r="4.5" fill="#DB2777" />
          <text x="150" y="164" textAnchor="middle" fontSize="12" fill="#6f655e">Lie down, knees bent, fingers on the midline</text>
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
        <p>Stay with breathing, bracing, bird dogs, dead bugs, and Pallof presses while gentler core workouts are on. Skip crunches and sit-ups in that mode.</p>
      </article>
      <Disclaimer />
    </div>
  );
}
