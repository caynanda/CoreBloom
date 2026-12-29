import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { BrandMark, Disclaimer } from './Layout.jsx';
import { freshProfile, setOnboarded, updateProfile } from '../lib/appState.js';
import { saveProfile } from '../lib/storage.js';

const EQUIPMENT = [
  ['dumbbells', 'Small dumbbells'],
  ['barbell', 'Barbell'],
  ['bands', 'Elastic bands'],
  ['doorAnchor', 'Door-anchor bands'],
  ['mats', 'Mats'],
  ['roller', 'Foam roller'],
  ['kettlebell', 'Kettlebell (optional)'],
];

export default function Onboarding() {
  const navigate = useNavigate();
  const [step, setStep] = useState(0);
  const [profile, setProfile] = useState(freshProfile());

  const setField = (key, value) => setProfile((prev) => ({ ...prev, [key]: value }));
  const setEquip = (key, value) => setProfile((prev) => ({
    ...prev,
    equipment: { ...prev.equipment, [key]: value },
  }));

  const finish = () => {
    saveProfile(profile);
    updateProfile(profile);
    setOnboarded(true);
    navigate('/', { replace: true });
  };

  return (
    <div className="app-shell">
      <div className="page no-tabs onboard-page">
        <div className="brand" style={{ marginBottom: 16 }}>
          <BrandMark />
          Core<span>Bloom</span>
        </div>

        {step === 0 && (
          <section>
            <h1>Home strength, built around real days.</h1>
            <p className="muted">Daily sessions of at least 40 minutes, simple family meals, and form guides you can glance at mid-set.</p>
            <div className="card">
              <p>Your stats stay on this device. No account is required.</p>
            </div>
            <Disclaimer />
          </section>
        )}

        {step === 1 && (
          <section>
            <h1>Your stats</h1>
            <p className="muted">Used only to estimate a moderate calorie and protein target.</p>
            <div className="field">
              <label htmlFor="name">First name (optional)</label>
              <input id="name" className="input" value={profile.name} onChange={(e) => setField('name', e.target.value)} />
            </div>
            <div className="field">
              <label htmlFor="age">Age</label>
              <input id="age" className="input" type="number" min="16" max="90" value={profile.age} onChange={(e) => setField('age', Number(e.target.value))} />
            </div>
            <div className="field">
              <label htmlFor="height">Height (cm)</label>
              <input id="height" className="input" type="number" value={profile.heightCm} onChange={(e) => setField('heightCm', Number(e.target.value))} />
            </div>
            <div className="field">
              <label htmlFor="weight">Weight (kg)</label>
              <input id="weight" className="input" type="number" value={profile.weightKg} onChange={(e) => setField('weightKg', Number(e.target.value))} />
            </div>
            <div className="field">
              <label htmlFor="activity">Daily activity outside workouts</label>
              <select id="activity" className="select" value={profile.activity} onChange={(e) => setField('activity', e.target.value)}>
                <option value="sedentary">Mostly seated</option>
                <option value="light">Lightly active</option>
                <option value="moderate">On your feet a fair amount</option>
                <option value="active">Very active</option>
              </select>
            </div>
            <div className="field">
              <label htmlFor="sex">Sex used for the calorie formula</label>
              <select id="sex" className="select" value={profile.sex} onChange={(e) => setField('sex', e.target.value)}>
                <option value="female">Female</option>
                <option value="male">Male</option>
                <option value="other">Prefer not to say</option>
              </select>
            </div>
          </section>
        )}

        {step === 2 && (
          <section>
            <h1>Equipment at home</h1>
            {EQUIPMENT.map(([key, label]) => (
              <label className="toggle" key={key}>
                <span>{label}</span>
                <input className="check" type="checkbox" checked={Boolean(profile.equipment[key])} onChange={(e) => setEquip(key, e.target.checked)} />
              </label>
            ))}
            <div className="field" style={{ marginTop: 12 }}>
              <label htmlFor="bells">Dumbbell weights you own (lb, comma separated)</label>
              <input
                id="bells"
                className="input"
                defaultValue={(profile.weights.dumbbellLb || []).join(', ')}
                onBlur={(e) => setProfile((prev) => ({
                  ...prev,
                  weights: {
                    ...prev.weights,
                    dumbbellLb: e.target.value.split(',').map((n) => Number(n.trim())).filter((n) => n > 0),
                  },
                }))}
              />
            </div>
            <div className="field">
              <label htmlFor="bar">Barbell or plate load (lb)</label>
              <input id="bar" className="input" type="number" value={profile.weights.barbellLb} onChange={(e) => setProfile((prev) => ({ ...prev, weights: { ...prev.weights, barbellLb: Number(e.target.value) } }))} />
            </div>
          </section>
        )}

        {step === 3 && (
          <section>
            <h1>Training modes</h1>
            <label className="toggle">
              <span>Knee-friendly mode</span>
              <input className="check" type="checkbox" checked={profile.kneeFriendly} onChange={(e) => setField('kneeFriendly', e.target.checked)} />
            </label>
            <label className="toggle">
              <span>Postpartum core mode</span>
              <input className="check" type="checkbox" checked={profile.postpartumCore} onChange={(e) => setField('postpartumCore', e.target.checked)} />
            </label>
            <label className="toggle">
              <span>Dizziness precautions</span>
              <input className="check" type="checkbox" checked={profile.dizzinessCare} onChange={(e) => setField('dizzinessCare', e.target.checked)} />
            </label>
            <div className="card" style={{ marginTop: 12 }}>
              <p>Knee-friendly mode skips jumping, running, deep loaded squats and lunges, and twisting on a planted foot. Core mode starts with breathing, bracing, dead bugs, bird dogs, and Pallof presses.</p>
            </div>
            <Disclaimer />
          </section>
        )}

        <div className="btn-row">
          {step > 0 ? <button className="btn btn-ghost" type="button" onClick={() => setStep(step - 1)}>Back</button> : <span />}
          {step < 3 ? (
            <button className="btn btn-primary" type="button" onClick={() => setStep(step + 1)}>Continue</button>
          ) : (
            <button className="btn btn-primary" type="button" onClick={finish}>Start CoreBloom</button>
          )}
        </div>
      </div>
    </div>
  );
}
