import React, { useState } from 'react';
import { getProfile, updateProfile } from '../lib/appState.js';
import BodyStatsFields from './BodyStatsFields.jsx';
import { Disclaimer } from './Layout.jsx';

export default function Profile() {
  const [profile, setProfile] = useState(getProfile());
  const [saved, setSaved] = useState(false);

  const save = () => {
    updateProfile(profile);
    setSaved(true);
  };

  return (
    <div className="page">
      <div className="kicker">You</div>
      <h1>Profile and gear</h1>
      <div className="field">
        <label htmlFor="name">First name</label>
        <input id="name" className="input" value={profile.name} onChange={(e) => setProfile({ ...profile, name: e.target.value })} />
      </div>
      <div className="field">
        <label htmlFor="age">Age</label>
        <input id="age" className="input" type="number" value={profile.age} onChange={(e) => setProfile({ ...profile, age: Number(e.target.value) })} />
      </div>
      <BodyStatsFields profile={profile} onChange={(patch) => setProfile({ ...profile, ...patch })} />
      <div className="field">
        <label htmlFor="activity">Daily activity outside workouts</label>
        <select id="activity" className="select" value={profile.activity} onChange={(e) => setProfile({ ...profile, activity: e.target.value })}>
          <option value="sedentary">Mostly seated</option>
          <option value="light">Lightly active</option>
          <option value="moderate">On your feet a fair amount</option>
          <option value="active">Very active</option>
        </select>
      </div>
      <div className="field">
        <label htmlFor="sex">Sex used for the calorie formula</label>
        <select id="sex" className="select" value={profile.sex} onChange={(e) => setProfile({ ...profile, sex: e.target.value })}>
          <option value="female">Female</option>
          <option value="male">Male</option>
          <option value="other">Prefer not to say</option>
        </select>
      </div>
      <div className="field">
        <label htmlFor="bells">Dumbbell weights you own (lb)</label>
        <input
          id="bells"
          className="input"
          defaultValue={(profile.weights.dumbbellLb || []).join(', ')}
          onBlur={(e) => setProfile({
            ...profile,
            weights: {
              ...profile.weights,
              dumbbellLb: e.target.value.split(',').map((n) => Number(n.trim())).filter((n) => n > 0),
            },
          })}
        />
      </div>
      <div className="field">
        <label htmlFor="bar">Barbell working load (lb)</label>
        <input id="bar" className="input" type="number" value={profile.weights.barbellLb} onChange={(e) => setProfile({ ...profile, weights: { ...profile.weights, barbellLb: Number(e.target.value) } })} />
        <p className="muted">The load the session should suggest for barbell lifts.</p>
      </div>
      <label className="toggle"><span>Knee-friendly workouts</span><input className="check" type="checkbox" checked={profile.kneeFriendly} onChange={(e) => setProfile({ ...profile, kneeFriendly: e.target.checked })} /></label>
      <label className="toggle"><span>Gentler core workouts</span><input className="check" type="checkbox" checked={profile.postpartumCore} onChange={(e) => setProfile({ ...profile, postpartumCore: e.target.checked })} /></label>
      <label className="toggle"><span>Stand-up reminders</span><input className="check" type="checkbox" checked={profile.dizzinessCare} onChange={(e) => setProfile({ ...profile, dizzinessCare: e.target.checked })} /></label>
      <p className="muted">These options stay off unless you turn them on. Knee-friendly workouts skip high-impact and deep loaded knee bends. Gentler core workouts favor breathing and controlled core moves. Stand-up reminders suggest standing slowly.</p>
      {[
        ['dumbbells', 'Small dumbbells'],
        ['barbell', 'Barbell'],
        ['bands', 'Elastic bands'],
        ['doorAnchor', 'Door-anchor bands'],
        ['mats', 'Mats'],
        ['roller', 'Foam roller'],
        ['kettlebell', 'Kettlebell available'],
      ].map(([key, label]) => (
        <label className="toggle" key={key}>
          <span>{label}</span>
          <input
            className="check"
            type="checkbox"
            checked={Boolean(profile.equipment[key])}
            onChange={(e) => setProfile({ ...profile, equipment: { ...profile.equipment, [key]: e.target.checked } })}
          />
        </label>
      ))}
      <div className="field">
        <label htmlFor="adults">Adult servings</label>
        <input id="adults" className="input" type="number" min="1" value={profile.adultServings} onChange={(e) => setProfile({ ...profile, adultServings: Number(e.target.value) })} />
      </div>
      <div className="field">
        <label htmlFor="kids">Little-kid servings</label>
        <input id="kids" className="input" type="number" min="0" value={profile.littleKidServings} onChange={(e) => setProfile({ ...profile, littleKidServings: Number(e.target.value) })} />
      </div>
      <button className="btn btn-primary" type="button" onClick={save}>Save on this device</button>
      {saved && <p className="banner" style={{ marginTop: 12 }}>Saved.</p>}
      <article className="card" style={{ marginTop: 16 }}>
        <h2>Image credits</h2>
        <p className="muted">Exercise animations are from the Open Exercises Dataset by Laurent Wu, licensed under CC BY 4.0. Where the library has no exact animation, the form guide labels the nearest match.</p>
        <p className="muted"><a href="https://github.com/laurentwu/open-exercises-dataset">github.com/laurentwu/open-exercises-dataset</a></p>
        <p className="muted"><a href="https://creativecommons.org/licenses/by/4.0/">creativecommons.org/licenses/by/4.0</a></p>
      </article>
      <div style={{ marginTop: 16 }}><Disclaimer /></div>
    </div>
  );
}
