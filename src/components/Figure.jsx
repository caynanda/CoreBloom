import React, { useEffect, useState } from 'react';
import { getPoseFamily } from '../lib/poses.js';
import { getExerciseProps, getLicensedVisual } from '../data/visuals.js';
import { getProfile } from '../lib/appState.js';

const SKIN = '#E2B089';
const SKIN_D = '#C99572';
const HAIR = '#3B2A24';
const TOP = '#6F9B84';
const TOP_D = '#587E6B';
const LEG = '#3A4540';
const LEG_D = '#2C3531';
const SHOE = '#E4D3BE';

function lerp(a, b, t) {
  return a + (b - a) * t;
}

function mixPose(a, b, t) {
  const out = { ...(a || {}) };
  Object.keys(b || {}).forEach((key) => {
    const av = a ? a[key] : undefined;
    const bv = b[key];
    if (av == null) {
      if (t > 0) {
        out[key] = bv;
      }
      return;
    }
    if (Array.isArray(av) && Array.isArray(bv)) {
      out[key] = [lerp(av[0], bv[0], t), lerp(av[1], bv[1], t)];
    } else {
      out[key] = t < 0.5 ? av : bv;
    }
  });
  return out;
}

function Limb({ a, b, w, fill }) {
  if (!a || !b) return null;
  return <line x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} stroke={fill} strokeWidth={w} strokeLinecap="round" />;
}

function Shoe({ heel, toe, ankle, fill }) {
  const h = heel || (ankle ? [ankle[0] - 12, ankle[1] + 8] : null);
  const t = toe || (ankle ? [ankle[0] + 16, ankle[1] + 8] : null);
  if (!h || !t) return null;
  const mx = (h[0] + t[0]) / 2;
  const my = (h[1] + t[1]) / 2;
  const ang = (Math.atan2(t[1] - h[1], t[0] - h[0]) * 180) / Math.PI;
  const len = Math.max(12, Math.hypot(t[0] - h[0], t[1] - h[1]));
  return <ellipse cx={mx} cy={my} rx={len / 2 + 1} ry={4.2} fill={fill} transform={`rotate(${ang} ${mx} ${my})`} />;
}

function Head({ c, facing = 1, front = false }) {
  if (!c) return null;
  if (front) {
    return (
      <g>
        <ellipse cx={c[0]} cy={c[1] + 1} rx="13" ry="14" fill={HAIR} />
        <ellipse cx={c[0]} cy={c[1]} rx="11" ry="12" fill={SKIN} />
        <circle cx={c[0] - 3.5} cy={c[1] - 1} r="1.3" fill="#2C2A28" />
        <circle cx={c[0] + 3.5} cy={c[1] - 1} r="1.3" fill="#2C2A28" />
      </g>
    );
  }
  return (
    <g>
      <ellipse cx={c[0] - facing * 1.4} cy={c[1]} rx="12.5" ry="13.5" fill={HAIR} />
      <ellipse cx={c[0]} cy={c[1]} rx="10.6" ry="12" fill={SKIN} />
      <ellipse cx={c[0] + facing * 8.2} cy={c[1] + 1.2} rx="2.2" ry="2.6" fill={SKIN} />
      <circle cx={c[0] + facing * 3.4} cy={c[1] - 1.2} r="1.2" fill="#2C2A28" />
    </g>
  );
}

function Props({ props }) {
  return (
    <g>
      {props.includes('mat') && <rect x="20" y="188" width="280" height="10" rx="3" fill="#C9D9C4" />}
      {props.includes('chair') && (
        <g>
          <rect x="62" y="84" width="10" height="62" rx="2" fill="#8B6A4A" />
          <rect x="62" y="142" width="78" height="10" rx="2" fill="#A67C52" />
          <rect x="68" y="152" width="8" height="56" fill="#8B6A4A" />
          <rect x="124" y="152" width="8" height="56" fill="#8B6A4A" />
        </g>
      )}
      {props.includes('wall') && <rect x="118" y="22" width="12" height="186" rx="2" fill="#C9BBA8" />}
      {props.includes('incline') && (
        <g>
          <rect x="78" y="148" width="70" height="12" rx="2" fill="#A67C52" />
          <rect x="86" y="160" width="8" height="28" fill="#8B6A4A" />
          <rect x="132" y="160" width="8" height="28" fill="#8B6A4A" />
        </g>
      )}
      {props.includes('step') && (
        <g>
          <rect x="148" y="168" width="112" height="36" rx="3" fill="#A67C52" />
          <rect x="148" y="168" width="112" height="7" rx="2" fill="#C49268" />
        </g>
      )}
      {props.includes('bench') && <rect x="118" y="156" width="86" height="12" rx="2" fill="#A67C52" />}
      {props.includes('bench-thrust') && (
        <g>
          <rect x="46" y="138" width="72" height="12" rx="2" fill="#A67C52" />
          <rect x="54" y="150" width="8" height="38" fill="#8B6A4A" />
          <rect x="100" y="150" width="8" height="38" fill="#8B6A4A" />
        </g>
      )}
      {props.includes('roller') && <ellipse cx="168" cy="176" rx="28" ry="10" fill="#C4A882" stroke="#8B7355" strokeWidth="2" />}
      {props.includes('door') && (
        <g>
          <rect x="18" y="18" width="12" height="190" rx="2" fill="#8A8178" />
          <circle cx="30" cy={props.includes('band-tricep') ? 36 : 96} r="4" fill="#5C564F" />
        </g>
      )}
    </g>
  );
}

function SideBody({ pose, props }) {
  const neck = pose.neck || (pose.head && pose.chest ? [(pose.head[0] + pose.chest[0]) / 2, (pose.head[1] + pose.chest[1]) / 2] : null);
  return (
    <g>
      <Limb a={pose.fShoulder} b={pose.fElbow} w={9} fill={TOP_D} />
      <Limb a={pose.fElbow} b={pose.fHand} w={7.5} fill={SKIN_D} />
      <Limb a={pose.fHip} b={pose.fKnee} w={13} fill={LEG_D} />
      <Limb a={pose.fKnee} b={pose.fAnkle} w={10} fill={LEG_D} />
      <Shoe heel={pose.fHeel} toe={pose.fToe} ankle={pose.fAnkle} fill="#E7DFD2" />
      <Limb a={pose.hip} b={pose.chest} w={24} fill={TOP} />
      <Limb a={pose.chest} b={neck} w={14} fill={TOP} />
      {pose.hip && <ellipse cx={pose.hip[0]} cy={pose.hip[1]} rx="14" ry="12" fill={LEG} />}
      <Limb a={pose.hip} b={pose.knee} w={15} fill={LEG} />
      <Limb a={pose.knee} b={pose.ankle} w={11} fill={LEG} />
      <Shoe heel={pose.heel} toe={pose.toe} ankle={pose.ankle} fill={SHOE} />
      <Limb a={pose.shoulder} b={pose.elbow} w={10} fill={TOP} />
      <Limb a={pose.elbow} b={pose.hand} w={8} fill={SKIN} />
      {pose.hand && <ellipse cx={pose.hand[0]} cy={pose.hand[1]} rx="4.4" ry="3.6" fill={SKIN} />}
      <Limb a={neck} b={pose.head} w={8} fill={SKIN} />
      <Head c={pose.head} facing={pose.facing || 1} />
      {pose.head && pose.hand && pose.hand[1] < pose.head[1] + 4 && (
        <g>
          <Limb a={pose.shoulder} b={pose.elbow} w={10} fill={TOP} />
          <Limb a={pose.elbow} b={pose.hand} w={8} fill={SKIN} />
          <ellipse cx={pose.hand[0]} cy={pose.hand[1]} rx="4.4" ry="3.6" fill={SKIN} />
        </g>
      )}
      {props.includes('bench') && pose.fHand && (
        <g>
          <Limb a={pose.fShoulder} b={pose.fElbow} w={9} fill={TOP_D} />
          <Limb a={pose.fElbow} b={pose.fHand} w={7.5} fill={SKIN_D} />
          <ellipse cx={pose.fHand[0]} cy={pose.fHand[1]} rx="4.2" ry="3.4" fill={SKIN_D} />
        </g>
      )}
      {props.includes('dumbbell-hips') && pose.hip && (
        <g>
          <rect x={pose.hip[0] - 14} y={pose.hip[1] - 16} width="28" height="6" rx="2" fill="#5C564F" />
          <rect x={pose.hip[0] - 18} y={pose.hip[1] - 20} width="6" height="14" rx="1.5" fill="#3A4540" />
          <rect x={pose.hip[0] + 12} y={pose.hip[1] - 20} width="6" height="14" rx="1.5" fill="#3A4540" />
        </g>
      )}
      {props.includes('barbell-hips') && pose.hip && (
        <g>
          <rect x={pose.hip[0] - 36} y={pose.hip[1] - 22} width="68" height="6" rx="2" fill="#5C564F" />
          <ellipse cx={pose.hip[0] - 34} cy={pose.hip[1] - 19} rx="6.5" ry="15" fill="#3A4540" />
          <ellipse cx={pose.hip[0] + 30} cy={pose.hip[1] - 19} rx="7" ry="16" fill="#2C3531" />
        </g>
      )}
      {(props.includes('dumbbell') || props.includes('dumbbell-single') || props.includes('dumbbell-chest')) && pose.hand && (
        <g>
          <rect x={pose.hand[0] - 11} y={pose.hand[1] - 4} width="22" height="8" rx="2" fill="#5C564F" />
          {props.includes('dumbbell') && pose.fHand && <rect x={pose.fHand[0] - 8} y={pose.fHand[1] - 3} width="16" height="6" rx="2" fill="#4A453F" />}
        </g>
      )}
      {props.includes('dumbbell-lap') && pose.knee && (
        <g>
          <rect x={pose.knee[0] - 16} y={pose.knee[1] - 14} width="30" height="5" rx="2" fill="#5C564F" />
          <rect x={pose.knee[0] - 20} y={pose.knee[1] - 18} width="6" height="13" rx="1.5" fill="#3A4540" />
          <rect x={pose.knee[0] + 12} y={pose.knee[1] - 18} width="6" height="13" rx="1.5" fill="#3A4540" />
        </g>
      )}
      {props.includes('kettlebell') && pose.hand && (
        <g>
          <rect x={pose.hand[0] - 4} y={pose.hand[1] - 8} width="8" height="6" rx="2" fill="#5C564F" />
          <circle cx={pose.hand[0]} cy={pose.hand[1] + 7} r="8" fill="#3A4540" />
        </g>
      )}
      {props.includes('barbell') && pose.hand && (
        <g>
          <rect x={pose.hand[0] - 4} y={pose.hand[1] - 2} width="26" height="4" rx="2" fill="#5C564F" />
          <ellipse cx={pose.hand[0] + 2} cy={pose.hand[1]} rx="6" ry="14" fill="#2C3531" />
          <ellipse cx={pose.hand[0] + 18} cy={pose.hand[1]} rx="3.6" ry="9" fill="#4A453F" />
          <ellipse cx={pose.hand[0]} cy={pose.hand[1]} rx="4.4" ry="3.6" fill={SKIN} />
        </g>
      )}
    </g>
  );
}

function FrontBody({ pose }) {
  const neck = pose.neck || [pose.head[0], pose.head[1] + 16];
  return (
    <g>
      <Limb a={pose.lHip} b={pose.lKnee} w={13} fill={LEG_D} />
      <Limb a={pose.lKnee} b={pose.lAnkle} w={10.5} fill={LEG_D} />
      <Shoe heel={pose.lHeel} toe={pose.lToe} ankle={pose.lAnkle} fill="#E7DFD2" />
      <Limb a={pose.rHip} b={pose.rKnee} w={14} fill={LEG} />
      <Limb a={pose.rKnee} b={pose.rAnkle} w={11} fill={LEG} />
      <Shoe heel={pose.rHeel} toe={pose.rToe} ankle={pose.rAnkle} fill={SHOE} />
      <path
        d={`M ${pose.lShoulder[0]} ${pose.lShoulder[1]} Q ${pose.chest[0]} ${pose.chest[1] - 10} ${pose.rShoulder[0]} ${pose.rShoulder[1]} L ${pose.rHip[0] + 4} ${pose.rHip[1]} Q ${pose.hip[0]} ${pose.hip[1] + 10} ${pose.lHip[0] - 4} ${pose.lHip[1]} Z`}
        fill={TOP}
      />
      <ellipse cx={pose.hip[0]} cy={pose.hip[1]} rx="20" ry="12" fill={LEG} />
      <Limb a={pose.lShoulder} b={pose.lElbow} w={9} fill={TOP_D} />
      <Limb a={pose.lElbow} b={pose.lHand} w={8} fill={SKIN_D} />
      <Limb a={pose.rShoulder} b={pose.rElbow} w={10} fill={TOP} />
      <Limb a={pose.rElbow} b={pose.rHand} w={8.4} fill={SKIN} />
      {pose.lHand && <ellipse cx={pose.lHand[0]} cy={pose.lHand[1]} rx="4.2" ry="3.5" fill={SKIN} />}
      {pose.rHand && <ellipse cx={pose.rHand[0]} cy={pose.rHand[1]} rx="4.2" ry="3.5" fill={SKIN} />}
      <Limb a={neck} b={pose.head} w={8} fill={SKIN} />
      <Head c={pose.head} front />
    </g>
  );
}

function FrontWeights({ props, pose }) {
  if (!props.includes('dumbbell') || !pose.lHand || !pose.rHand) {
    return null;
  }
  return (
    <g>
      <rect x={pose.lHand[0] - 8} y={pose.lHand[1] - 3} width="16" height="6" rx="2" fill="#5C564F" />
      <rect x={pose.rHand[0] - 8} y={pose.rHand[1] - 3} width="16" height="6" rx="2" fill="#5C564F" />
    </g>
  );
}

function Bands({ props, pose }) {
  if (props.includes('band-hands') && pose.lHand && pose.rHand) {
    return <line x1={pose.lHand[0]} y1={pose.lHand[1] - 6} x2={pose.rHand[0]} y2={pose.rHand[1] - 6} stroke="#DB2777" strokeWidth="4" strokeLinecap="round" />;
  }
  if (props.includes('band-hands') && pose.hand && !props.includes('door')) {
    const footX = pose.heel && pose.toe ? (pose.heel[0] + pose.toe[0]) / 2 : (pose.toe ? pose.toe[0] : pose.hand[0]);
    const footY = 206;
    return (
      <g>
        <ellipse cx={footX} cy={footY} rx="15" ry="4.5" fill="none" stroke="#DB2777" strokeWidth="3.2" />
        <path d={`M ${footX - 8} ${footY} C ${footX - 18} ${(pose.hand[1] + footY) / 2} ${pose.hand[0] - 8} ${pose.hand[1] + 18} ${pose.hand[0]} ${pose.hand[1]}`} fill="none" stroke="#DB2777" strokeWidth="3.4" />
      </g>
    );
  }
  if (props.includes('band-tricep') && pose.hand) {
    const peak = Math.min(16, pose.hand[1] - 10);
    return <path d={`M 30 36 Q ${(30 + pose.hand[0]) / 2} ${peak} ${pose.hand[0]} ${pose.hand[1]}`} fill="none" stroke="#DB2777" strokeWidth="3.4" />;
  }
  if ((props.includes('band-hands') || props.includes('band-pallof')) && pose.hand) {
    const anchorY = props.includes('band-pallof') ? 96 : 96;
    return <path d={`M 30 ${anchorY} Q ${(30 + pose.hand[0]) / 2} ${anchorY - 6} ${pose.hand[0]} ${pose.hand[1]}`} fill="none" stroke="#DB2777" strokeWidth="3.4" />;
  }
  if (props.includes('band-high') && pose.lHand && pose.rHand) {
    return (
      <g>
        <path d={`M 30 40 Q 80 34 ${pose.lHand[0]} ${pose.lHand[1]}`} fill="none" stroke="#DB2777" strokeWidth="3.2" />
        <path d={`M 30 40 Q 90 38 ${pose.rHand[0]} ${pose.rHand[1]}`} fill="none" stroke="#DB2777" strokeWidth="3.2" />
      </g>
    );
  }
  if (props.includes('band-knees') && pose.lKnee && pose.rKnee) {
    return <path d={`M ${pose.lKnee[0]} ${pose.lKnee[1]} Q 160 ${pose.lKnee[1] + 8} ${pose.rKnee[0]} ${pose.rKnee[1]}`} fill="none" stroke="#DB2777" strokeWidth="3.4" />;
  }
  if (props.includes('band-knees') && pose.knee) {
    return <path d={`M 30 150 Q 90 158 ${pose.knee[0]} ${pose.knee[1]}`} fill="none" stroke="#DB2777" strokeWidth="3.4" />;
  }
  if (props.includes('band-ankle') && pose.ankle) {
    return <path d={`M 30 186 L ${pose.ankle[0]} ${pose.ankle[1]}`} fill="none" stroke="#DB2777" strokeWidth="3.6" strokeLinecap="round" />;
  }
  if (props.includes('band-back') && pose.chest) {
    return <path d={`M ${pose.chest[0] - 16} ${pose.chest[1]} Q ${pose.hip[0]} ${pose.hip[1] + 8} ${pose.chest[0] + 10} ${pose.chest[1] + 6}`} fill="none" stroke="#DB2777" strokeWidth="3.2" />;
  }
  return null;
}

export function FigureStage({ poseKey, exerciseId, phase = 'loop', label }) {
  const licensed = getLicensedVisual(exerciseId);
  const family = getPoseFamily(poseKey);
  const [tick, setTick] = useState(phase === 'end' ? 1 : 0);

  useEffect(() => {
    if (licensed || phase !== 'loop') {
      setTick(phase === 'end' ? 1 : 0);
      return undefined;
    }
    let raf;
    const start = performance.now();
    const loop = (now) => {
      const wave = ((now - start) / 1600) % 2;
      const t = wave < 1 ? wave : 2 - wave;
      setTick(t < 0.5 ? 2 * t * t : 1 - ((-2 * t + 2) ** 2) / 2);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, [phase, poseKey, licensed]);

  if (licensed) {
    const src = phase === 'start' || (phase === 'loop' && tick < 0.5) ? licensed.start : licensed.end;
    return (
      <div className="licensed-figure">
        <img src={src} alt={label || 'Exercise form'} />
        <span>{licensed.credit}</span>
      </div>
    );
  }

  const pose = mixPose(family.start, family.end, tick);
  const props = (() => {
    const base = getExerciseProps(exerciseId, family.props || []);
    if (exerciseId === 'hip-thrust' && getProfile()?.equipment?.barbell) {
      return ['mat', 'bench-thrust', 'barbell-hips'];
    }
    return base;
  })();
  const view = pose.view || family.start.view;

  return (
    <svg className="figure-stage" viewBox="0 0 320 220" role="img" aria-label={label || 'Exercise form figure'}>
      <rect width="320" height="220" rx="18" fill="#F7F1E8" />
      <Props props={props} />
      {view === 'front' && <FrontBody pose={pose} />}
      {view === 'front' && <FrontWeights props={props} pose={pose} />}
      {(view === 'side' || !view) && <SideBody pose={pose} props={props} />}
      {view === 'quad' && (
        <g>
          <Limb a={pose.fHip || pose.hip} b={pose.fKnee || [pose.knee[0] + 8, pose.knee[1]]} w={12} fill={LEG_D} />
          <Limb a={pose.fKnee || [pose.knee[0] + 8, pose.knee[1]]} b={pose.fAnkle || pose.ankle || [pose.knee[0] + 16, 186]} w={9} fill={LEG_D} />
          <Limb a={pose.hip} b={pose.extKnee || pose.knee} w={14} fill={LEG} />
          <Limb a={pose.extKnee || pose.knee} b={pose.extAnkle || pose.ankle || [pose.knee[0] + 10, 188]} w={10} fill={LEG} />
          <Limb a={pose.chest} b={pose.hip} w={22} fill={TOP} />
          <Limb a={pose.fShoulder || pose.chest} b={pose.fElbow || [pose.hand[0] + 8, (pose.hand[1] + pose.chest[1]) / 2]} w={8} fill={TOP_D} />
          <Limb a={pose.fElbow || [pose.hand[0] + 8, (pose.hand[1] + pose.chest[1]) / 2]} b={pose.fHand || [pose.hand[0] + 6, pose.hand[1]]} w={7} fill={SKIN_D} />
          <Limb a={pose.shoulder || pose.chest} b={pose.elbow || [(pose.hand[0] + pose.chest[0]) / 2, (pose.hand[1] + pose.chest[1]) / 2]} w={9} fill={TOP} />
          <Limb a={pose.elbow || [(pose.hand[0] + pose.chest[0]) / 2, (pose.hand[1] + pose.chest[1]) / 2]} b={pose.hand} w={8} fill={SKIN} />
          <Limb a={pose.chest} b={pose.neck} w={12} fill={TOP} />
          <Limb a={pose.neck} b={pose.head} w={8} fill={SKIN} />
          <Head c={pose.head} facing={-1} />
        </g>
      )}
      {view === 'push' && (
        <g>
          <Limb a={pose.fHip || pose.hip} b={pose.fKnee || pose.knee} w={11} fill={LEG_D} />
          <Limb a={pose.fKnee || pose.knee} b={pose.fAnkle || pose.ankle} w={9} fill={LEG_D} />
          <Limb a={pose.hip} b={pose.knee} w={13} fill={LEG} />
          <Limb a={pose.knee} b={pose.ankle} w={10} fill={LEG} />
          <Limb a={pose.chest} b={pose.hip} w={22} fill={TOP} />
          <Limb a={pose.chest} b={pose.elbow || [(pose.hand[0] + 8), (pose.hand[1] + pose.chest[1]) / 2]} w={9} fill={TOP} />
          <Limb a={pose.elbow || [(pose.hand[0] + 8), (pose.hand[1] + pose.chest[1]) / 2]} b={pose.hand} w={8} fill={SKIN} />
          <Limb a={pose.chest} b={pose.neck} w={12} fill={TOP} />
          <Limb a={pose.neck} b={pose.head} w={8} fill={SKIN} />
          <Head c={pose.head} facing={-1} />
        </g>
      )}
      {view === 'sideplank' && (
        <g>
          <Limb a={pose.chest} b={pose.hip} w={22} fill={TOP} />
          <Limb a={pose.hip} b={pose.knee} w={14} fill={LEG} />
          <Limb a={pose.knee} b={pose.ankle} w={10} fill={LEG} />
          <Limb a={pose.chest} b={pose.elbow} w={9} fill={TOP} />
          <Limb a={pose.elbow} b={pose.hand} w={8} fill={SKIN} />
          <Limb a={pose.chest} b={pose.neck} w={12} fill={TOP} />
          <Limb a={pose.neck} b={pose.head} w={8} fill={SKIN} />
          <Head c={pose.head} facing={-1} />
        </g>
      )}
      {view === 'child' && (
        <g>
          <Limb a={pose.hip} b={pose.knee} w={14} fill={LEG} />
          <Limb a={pose.knee} b={pose.ankle} w={10} fill={LEG} />
          <Limb a={pose.chest} b={pose.hip} w={22} fill={TOP} />
          <Limb a={pose.shoulder || pose.chest} b={pose.elbow || pose.hand} w={9} fill={TOP} />
          <Limb a={pose.elbow || pose.chest} b={pose.hand} w={8} fill={SKIN} />
          <Limb a={pose.chest} b={pose.neck} w={12} fill={TOP} />
          <Limb a={pose.neck} b={pose.head} w={8} fill={SKIN} />
          <Head c={pose.head} facing={-1} />
        </g>
      )}
      <Bands props={props} pose={pose} />
    </svg>
  );
}

export default function Figure({ poseKey, exerciseId, animate = true, label }) {
  return <FigureStage poseKey={poseKey} exerciseId={exerciseId} phase={animate ? 'loop' : 'start'} label={label} />;
}
