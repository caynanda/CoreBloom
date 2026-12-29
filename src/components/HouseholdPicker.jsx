import React from 'react';

function Stepper({ label, value, min, onChange }) {
  return (
    <div className="stepper">
      <span>{label}</span>
      <div className="stepper-controls">
        <button
          className="stepper-btn"
          type="button"
          aria-label={`Fewer ${label.toLowerCase()}`}
          disabled={value <= min}
          onClick={() => onChange(Math.max(min, value - 1))}
        >
          −
        </button>
        <b>{value}</b>
        <button
          className="stepper-btn"
          type="button"
          aria-label={`More ${label.toLowerCase()}`}
          onClick={() => onChange(value + 1)}
        >
          +
        </button>
      </div>
    </div>
  );
}

export default function HouseholdPicker({ profile, onChange }) {
  const adults = Math.max(1, Number(profile.adultServings) || 1);
  const kids = Math.max(0, Number(profile.littleKidServings) || 0);

  return (
    <div className="household-picker">
      <Stepper label="Adults" value={adults} min={1} onChange={(adultServings) => onChange({ adultServings })} />
      <Stepper label="Little kids" value={kids} min={0} onChange={(littleKidServings) => onChange({ littleKidServings })} />
    </div>
  );
}

export function householdLabel(profile) {
  const adults = Math.max(1, Number(profile.adultServings) || 1);
  const kids = Math.max(0, Number(profile.littleKidServings) || 0);
  const adultText = adults === 1 ? '1 adult' : `${adults} adults`;
  if (!kids) {
    return adultText;
  }
  const kidText = kids === 1 ? '1 little kid' : `${kids} little kids`;
  return `${adultText} and ${kidText}`;
}
