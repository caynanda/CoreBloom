import React from 'react';

export default function MealArt({ meal }) {
  const slot = meal?.slot || 'dinner';
  const name = String(meal?.name || '').toLowerCase();
  return (
    <svg viewBox="0 0 320 150" className="figure-stage" role="img" aria-label={`${meal?.name || 'Meal'} illustration`}>
      <rect width="320" height="150" rx="18" fill="#F7F1E8" />
      <ellipse cx="160" cy="92" rx="112" ry="38" fill="#fffdf9" stroke="#eadfce" strokeWidth="3" />
      {slot === 'breakfast' && (
        <g>
          <ellipse cx="160" cy="96" rx="54" ry="22" fill="#fffaf2" stroke="#e4d3bc" strokeWidth="2" />
          <ellipse cx="160" cy="94" rx="40" ry="14" fill="#e7c99a" />
          {name.includes('oat') && (
            <g>
              <circle cx="142" cy="88" r="8" fill="#f2d36b" />
              <circle cx="158" cy="98" r="6" fill="#f4c95d" />
              <rect x="172" y="84" width="24" height="8" rx="4" fill="#c9844a" />
              <ellipse cx="168" cy="100" rx="14" ry="6" fill="#f7f1e4" />
            </g>
          )}
          {name.includes('egg') && (
            <g>
              <ellipse cx="146" cy="92" rx="16" ry="10" fill="#f4e2a8" />
              <rect x="168" y="80" width="28" height="22" rx="3" fill="#e2c39a" />
            </g>
          )}
          {!name.includes('oat') && !name.includes('egg') && (
            <g>
              <ellipse cx="160" cy="94" rx="28" ry="12" fill="#f7f1e4" />
              <circle cx="148" cy="90" r="6" fill="#e7a15a" />
              <circle cx="168" cy="96" r="5" fill="#d96b7c" />
            </g>
          )}
        </g>
      )}
      {slot === 'lunch' && (
        <g>
          <ellipse cx="160" cy="92" rx="70" ry="16" fill="#e7c9a0" />
          <path d="M96 92 Q160 62 224 92" fill="#f0d7b0" />
          <rect x="124" y="84" width="72" height="6" rx="3" fill="#d7ead8" />
          <rect x="132" y="94" width="56" height="6" rx="3" fill="#e8b48a" />
        </g>
      )}
      {slot === 'snack' && (
        <g>
          {name.includes('apple') ? (
            <g>
              <circle cx="132" cy="90" r="24" fill="#e25b4c" />
              <rect x="130" y="64" width="4" height="12" rx="2" fill="#6f9b84" />
              <path d="M134 66 Q146 60 150 70" fill="none" stroke="#6f9b84" strokeWidth="3" />
            </g>
          ) : (
            <ellipse cx="132" cy="92" rx="14" ry="26" fill="#f2d36b" />
          )}
          <rect x="168" y="74" width="42" height="32" rx="6" fill="#f0d48a" />
          <rect x="174" y="82" width="30" height="6" rx="2" fill="#e2c06a" />
        </g>
      )}
      {slot === 'dinner' && (
        <g>
          <ellipse cx="118" cy="90" rx="28" ry="16" fill="#e8c39a" />
          <ellipse cx="168" cy="86" rx="30" ry="14" fill="#f3efe4" />
          <ellipse cx="206" cy="98" rx="26" ry="12" fill="#d7ead8" />
          <rect x="196" y="90" width="8" height="16" rx="3" fill="#8fbf8a" />
          <rect x="208" y="88" width="8" height="18" rx="3" fill="#7aaf78" />
        </g>
      )}
    </svg>
  );
}
