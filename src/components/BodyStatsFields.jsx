import React from 'react';
import { cmToFeetInches, feetInchesToCm, kgToLb, lbToKg } from '../lib/units.js';

export default function BodyStatsFields({ profile, onChange }) {
  const height = cmToFeetInches(profile.heightCm);
  const weightLb = kgToLb(profile.weightKg);

  const setHeight = (feet, inches) => {
    const nextFeet = Math.max(3, Math.min(7, Number(feet) || 0));
    const nextInches = Math.max(0, Math.min(11, Number(inches) || 0));
    onChange({ heightCm: feetInchesToCm(nextFeet, nextInches) });
  };

  return (
    <>
      <div className="field">
        <label htmlFor="height-ft">Height</label>
        <div className="household-grid">
          <label className="muted" htmlFor="height-ft">
            Feet
            <input
              id="height-ft"
              className="input"
              type="number"
              min="3"
              max="7"
              value={height.feet}
              onChange={(e) => setHeight(e.target.value, height.inches)}
            />
          </label>
          <label className="muted" htmlFor="height-in">
            Inches
            <input
              id="height-in"
              className="input"
              type="number"
              min="0"
              max="11"
              value={height.inches}
              onChange={(e) => setHeight(height.feet, e.target.value)}
            />
          </label>
        </div>
      </div>
      <div className="field">
        <label htmlFor="weight">Weight (lb)</label>
        <input
          id="weight"
          className="input"
          type="number"
          min="70"
          max="400"
          value={weightLb}
          onChange={(e) => onChange({ weightKg: lbToKg(e.target.value) })}
        />
      </div>
    </>
  );
}
