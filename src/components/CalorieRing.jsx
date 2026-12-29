import React from 'react';

export default function CalorieRing({ left, total, eaten }) {
  const size = 108;
  const stroke = 10;
  const radius = (size - stroke) / 2;
  const circ = 2 * Math.PI * radius;
  const pct = total ? Math.min(1, Math.max(0, eaten / total)) : 0;
  return (
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} role="img" aria-label={`${left} calories left`}>
      <circle cx={size / 2} cy={size / 2} r={radius} fill="none" stroke="#efe4d6" strokeWidth={stroke} />
      <circle
        cx={size / 2}
        cy={size / 2}
        r={radius}
        fill="none"
        stroke="#db2777"
        strokeWidth={stroke}
        strokeLinecap="round"
        strokeDasharray={`${circ * pct} ${circ}`}
        transform={`rotate(-90 ${size / 2} ${size / 2})`}
      />
      <text x="50%" y="48%" textAnchor="middle" fontSize="20" fontWeight="800" fill="#2c2420">{left}</text>
      <text x="50%" y="66%" textAnchor="middle" fontSize="11" fontWeight="700" fill="#6f655e">kcal left</text>
    </svg>
  );
}
