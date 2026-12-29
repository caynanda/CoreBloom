import React, { useState } from 'react';
import { getProfile, updateProfile } from '../lib/appState.js';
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
      <div className="field">
        <label htmlFor="height">Height (cm)</label>
        <input id="height" className="input" type="number" value={profile.heightCm} onChange={(e) => setProfile({ ...profile, heightCm: Number(e.target.value) })} />
      </div>
      <div className="field">
        <label htmlFor="weight">Weight (kg)</label>
        <input id="weight" className="input" type="number" value={profile.weightKg} onChange={(e) => setProfile({ ...profile, weightKg: Number(e.target.value) })} />
      </div>
      <label className="toggle"><span>Knee-friendly mode</span><input className="check" type="checkbox" checked={profile.kneeFriendly} onChange={(e) => setProfile({ ...profile, kneeFriendly: e.target.checked })} /></label>
      <label className="toggle"><span>Postpartum core mode</span><input className="check" type="checkbox" checked={profile.postpartumCore} onChange={(e) => setProfile({ ...profile, postpartumCore: e.target.checked })} /></label>
      <label className="toggle"><span>Dizziness precautions</span><input className="check" type="checkbox" checked={profile.dizzinessCare} onChange={(e) => setProfile({ ...profile, dizzinessCare: e.target.checked })} /></label>
      <label className="toggle"><span>Kettlebell available</span><input className="check" type="checkbox" checked={profile.equipment.kettlebell} onChange={(e) => setProfile({ ...profile, equipment: { ...profile.equipment, kettlebell: e.target.checked } })} /></label>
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
      <div style={{ marginTop: 16 }}><Disclaimer /></div>
    </div>
  );
}
