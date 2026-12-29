import React, { useEffect, useRef } from 'react';
import { getPoseFamily } from '../lib/poses.js';

const SKIN = '#E2B089';
const SKIN_D = '#C99572';
const HAIR = '#3B2A24';
const TOP = '#6F9B84';
const TOP_D = '#587E6B';
const LEG = '#3A4540';
const LEG_D = '#2C3531';
const SHOE = '#F4EEE4';

function lerp(a, b, t) {
  return a + (b - a) * t;
}

function lerpPt(a, b, t) {
  if (!a || !b) {
    return a || b;
  }
  return [lerp(a[0], b[0], t), lerp(a[1], b[1], t)];
}

function mixPose(a, b, t) {
  const out = {};
  const keys = new Set([...Object.keys(a || {}), ...Object.keys(b || {})]);
  keys.forEach((key) => {
    const av = a ? a[key] : undefined;
    const bv = b ? b[key] : undefined;
    if (Array.isArray(av) && Array.isArray(bv) && typeof av[0] === 'number') {
      out[key] = lerpPt(av, bv, t);
    } else {
      out[key] = t < 0.5 ? (av ?? bv) : (bv ?? av);
    }
  });
  return out;
}

function Capsule({ a, b, w, fill }) {
  if (!a || !b) {
    return null;
  }
  return (
    <line
      x1={a[0]}
      y1={a[1]}
      x2={b[0]}
      y2={b[1]}
      stroke={fill}
      strokeWidth={w}
      strokeLinecap="round"
    />
  );
}

function Shoe({ heel, toe, fill }) {
  if (!heel || !toe) {
    return null;
  }
  const mx = (heel[0] + toe[0]) / 2;
  const my = (heel[1] + toe[1]) / 2;
  const ang = (Math.atan2(toe[1] - heel[1], toe[0] - heel[0]) * 180) / Math.PI;
  const len = Math.max(10, Math.hypot(toe[0] - heel[0], toe[1] - heel[1]));
  return (
    <ellipse
      cx={mx}
      cy={my}
      rx={len / 2 + 1.4}
      ry={4}
      fill={fill}
      transform={`rotate(${ang} ${mx} ${my})`}
    />
  );
}

function HeadSide({ c, facing = 1 }) {
  if (!c) {
    return null;
  }
  return (
    <g>
      <ellipse cx={c[0] - facing * 1.2} cy={c[1] + 0.4} rx="12" ry="13.2" fill={HAIR} />
      <ellipse cx={c[0]} cy={c[1]} rx="10.4" ry="11.8" fill={SKIN} />
      <ellipse cx={c[0] + facing * 8.4} cy={c[1] + 1.4} rx="2.2" ry="2.7" fill={SKIN} />
      <circle cx={c[0] + facing * 3.6} cy={c[1] - 1.1} r="1.2" fill="#2C2A28" />
      <ellipse cx={c[0] - facing * 3.5} cy={c[1] - 9.5} rx="7.5" ry="5.2" fill={HAIR} />
    </g>
  );
}

function HeadFront({ c }) {
  if (!c) {
    return null;
  }
  return (
    <g>
      <ellipse cx={c[0]} cy={c[1] + 0.6} rx="12.4" ry="13.4" fill={HAIR} />
      <ellipse cx={c[0]} cy={c[1]} rx="10.6" ry="11.8" fill={SKIN} />
      <circle cx={c[0] - 3.4} cy={c[1] - 0.8} r="1.2" fill="#2C2A28" />
      <circle cx={c[0] + 3.4} cy={c[1] - 0.8} r="1.2" fill="#2C2A28" />
      <ellipse cx={c[0]} cy={c[1] - 10} rx="9.2" ry="5" fill={HAIR} />
    </g>
  );
}

function Props({ props }) {
  return (
    <g>
      {props.includes('mat') && <rect x="18" y="186" width="264" height="10" rx="3" fill="#C9D9C4" />}
      {props.includes('chair') && (
        <g>
          <rect x="46" y="86" width="9" height="66" rx="2" fill="#8B6A4A" />
          <rect x="46" y="148" width="78" height="9" rx="2" fill="#A67C52" />
          <rect x="52" y="157" width="7" height="50" fill="#8B6A4A" />
          <rect x="108" y="157" width="7" height="50" fill="#8B6A4A" />
        </g>
      )}
      {props.includes('wall') && <rect x="108" y="24" width="12" height="184" rx="2" fill="#C9BBA8" />}
      {props.includes('step') && <rect x="168" y="174" width="54" height="16" rx="3" fill="#A67C52" />}
      {props.includes('bench') && <rect x="118" y="168" width="70" height="10" rx="2" fill="#A67C52" />}
      {props.includes('roller') && <ellipse cx="156" cy="176" rx="22" ry="8" fill="#D7C4A8" />}
      {(props.includes('band-door') || props.includes('band-door-high')) && (
        <g>
          <rect x="22" y="24" width="10" height="184" rx="2" fill="#8A8178" />
          <circle cx="32" cy={props.includes('band-door-high') ? 48 : 104} r="4" fill="#5C564F" />
        </g>
      )}
    </g>
  );
}

function SideFigure({ pose, props }) {
  return (
    <g>
      <Capsule a={pose.fShoulder} b={pose.fElbow} w={9} fill={TOP_D} />
      <Capsule a={pose.fElbow} b={pose.fHand} w={7.4} fill={SKIN_D} />
      <Capsule a={pose.fHip} b={pose.fKnee} w={13} fill={LEG_D} />
      <Capsule a={pose.fKnee} b={pose.fAnkle} w={10} fill={LEG_D} />
      <Shoe heel={pose.fHeel} toe={pose.fToe} fill="#E7DFD2" />
      <Capsule a={pose.hip} b={pose.chest} w={24} fill={TOP} />
      <Capsule a={pose.chest} b={pose.neck} w={13} fill={TOP} />
      <ellipse cx={pose.hip?.[0]} cy={pose.hip?.[1]} rx="13.5" ry="11.5" fill={LEG} />
      <Capsule a={pose.hip} b={pose.knee} w={14.5} fill={LEG} />
      <Capsule a={pose.knee} b={pose.ankle} w={11} fill={LEG} />
      <Shoe heel={pose.heel} toe={pose.toe} fill={SHOE} />
      <Capsule a={pose.shoulder} b={pose.elbow} w={10.2} fill={TOP} />
      <Capsule a={pose.elbow} b={pose.hand} w={8} fill={SKIN} />
      {pose.hand && <ellipse cx={pose.hand[0]} cy={pose.hand[1]} rx="4.3" ry="3.6" fill={SKIN} />}
      <Capsule a={pose.neck} b={pose.head} w={8} fill={SKIN} />
      <HeadSide c={pose.head} facing={pose.facing || 1} />
      {props.includes('dumbbell') && pose.hand && (
        <g>
          <rect x={pose.hand[0] - 8} y={pose.hand[1] - 3} width="16" height="6" rx="2" fill="#5C564F" />
        </g>
      )}
      {props.includes('dumbbell-chest') && pose.hand && (
        <rect x={pose.hand[0] - 7} y={pose.hand[1] - 4} width="14" height="8" rx="2" fill="#5C564F" />
      )}
      {props.includes('kettlebell') && pose.hand && (
        <g>
          <rect x={pose.hand[0] - 4} y={pose.hand[1] - 8} width="8" height="6" rx="2" fill="#5C564F" />
          <circle cx={pose.hand[0]} cy={pose.hand[1] + 6} r="8" fill="#3A4540" />
        </g>
      )}
      {props.includes('barbell') && pose.hand && (
        <rect x={pose.hand[0] - 28} y={pose.hand[1] - 2} width="56" height="4" rx="2" fill="#5C564F" />
      )}
    </g>
  );
}

function FrontFigure({ pose }) {
  return (
    <g>
      <Capsule a={pose.lHip} b={pose.lKnee} w={13} fill={LEG_D} />
      <Capsule a={pose.lKnee} b={pose.lAnkle} w={10.5} fill={LEG_D} />
      <Shoe heel={pose.lHeel} toe={pose.lToe} fill="#E7DFD2" />
      <Capsule a={pose.rHip} b={pose.rKnee} w={14} fill={LEG} />
      <Capsule a={pose.rKnee} b={pose.rAnkle} w={11} fill={LEG} />
      <Shoe heel={pose.rHeel} toe={pose.rToe} fill={SHOE} />
      <path
        d={`M ${pose.lShoulder[0] - 2} ${pose.lShoulder[1]}
            Q ${pose.chest[0]} ${pose.chest[1] - 8} ${pose.rShoulder[0] + 2} ${pose.rShoulder[1]}
            L ${pose.rHip[0] + 5} ${pose.rHip[1]}
            Q ${pose.chest[0]} ${pose.hip[1] + 8} ${pose.lHip[0] - 5} ${pose.lHip[1]} Z`}
        fill={TOP}
      />
      <ellipse cx={pose.hip[0]} cy={pose.hip[1]} rx="20" ry="12" fill={LEG} />
      <Capsule a={pose.lShoulder} b={pose.lElbow} w={9.2} fill={TOP_D} />
      <Capsule a={pose.lElbow} b={pose.lHand || pose.hands} w={8} fill={SKIN_D} />
      <Capsule a={pose.rShoulder} b={pose.rElbow} w={10} fill={TOP} />
      <Capsule a={pose.rElbow} b={pose.rHand || pose.hands} w={8.4} fill={SKIN} />
      <Capsule a={pose.neck} b={pose.head} w={8} fill={SKIN} />
      <HeadFront c={pose.head} />
    </g>
  );
}

function QuadFigure({ pose }) {
  return (
    <g>
      <Capsule a={pose.hip} b={pose.knee} w={14} fill={LEG} />
      <Capsule a={pose.knee} b={[pose.knee[0] + 8, 186]} w={10} fill={LEG} />
      <Capsule a={pose.chest} b={pose.hip} w={22} fill={TOP} />
      <Capsule a={pose.chest} b={pose.hand} w={9} fill={SKIN} />
      {pose.extKnee && <Capsule a={pose.hip} b={pose.extKnee} w={12} fill={LEG_D} />}
      {pose.extAnkle && <Capsule a={pose.extKnee} b={pose.extAnkle} w={9} fill={LEG_D} />}
      <Capsule a={pose.neck} b={pose.head} w={8} fill={SKIN} />
      <HeadSide c={pose.head} facing={-1} />
    </g>
  );
}

function PushFigure({ pose }) {
  if (pose.hip && pose.knee && pose.hand && !pose.ankle && pose.head?.[1] > 100) {
    return <QuadFigure pose={pose} />;
  }
  if (!pose.ankle) {
    return <SideFigure pose={pose} props={[]} />;
  }
  return (
    <g>
      <Capsule a={pose.hip} b={pose.knee} w={13} fill={LEG} />
      <Capsule a={pose.knee} b={pose.ankle} w={10} fill={LEG} />
      <Capsule a={pose.chest} b={pose.hip} w={22} fill={TOP} />
      <Capsule a={pose.chest} b={pose.hand} w={9} fill={SKIN} />
      <Capsule a={pose.neck} b={pose.head} w={8} fill={SKIN} />
      <HeadSide c={pose.head} facing={-1} />
    </g>
  );
}

function BandLine({ props, pose }) {
  if (props.includes('band-door') && pose.hands) {
    return <path d={`M 32 104 Q ${(32 + pose.hands[0]) / 2} 98 ${pose.hands[0]} ${pose.hands[1]}`} fill="none" stroke="#DB2777" strokeWidth="3.4" strokeLinecap="round" />;
  }
  if (props.includes('band-door') && pose.hand) {
    return <path d={`M 32 104 Q ${(32 + pose.hand[0]) / 2} 96 ${pose.hand[0]} ${pose.hand[1]}`} fill="none" stroke="#DB2777" strokeWidth="3.4" strokeLinecap="round" />;
  }
  if (props.includes('band-door-high') && pose.lHand && pose.rHand) {
    return (
      <g>
        <path d={`M 32 48 Q 80 40 ${pose.lHand[0]} ${pose.lHand[1]}`} fill="none" stroke="#DB2777" strokeWidth="3.2" />
        <path d={`M 32 48 Q 80 44 ${pose.rHand[0]} ${pose.rHand[1]}`} fill="none" stroke="#DB2777" strokeWidth="3.2" />
      </g>
    );
  }
  if (props.includes('band-front') && pose.lHand && pose.rHand) {
    return <path d={`M ${pose.lHand[0]} ${pose.lHand[1]} L ${pose.rHand[0]} ${pose.rHand[1]}`} fill="none" stroke="#DB2777" strokeWidth="3.4" />;
  }
  if (props.includes('band-knee') && pose.lKnee && pose.rKnee) {
    return <path d={`M ${pose.lKnee[0]} ${pose.lKnee[1]} Q 150 ${pose.lKnee[1] + 8} ${pose.rKnee[0]} ${pose.rKnee[1]}`} fill="none" stroke="#DB2777" strokeWidth="3.4" />;
  }
  return null;
}

export function FigureStage({ poseKey, phase = 'loop', label }) {
  const family = getPoseFamily(poseKey);
  const [tick, setTick] = React.useState(phase === 'end' ? 1 : 0);
  const frame = useRef(0);

  useEffect(() => {
    if (phase !== 'loop') {
      setTick(phase === 'end' ? 1 : 0);
      return undefined;
    }
    let raf;
    const start = performance.now();
    const loop = (now) => {
      const t = ((now - start) / 1600) % 2;
      const wave = t < 1 ? t : 2 - t;
      const eased = wave < 0.5 ? 2 * wave * wave : 1 - ((-2 * wave + 2) ** 2) / 2;
      setTick(eased);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    frame.current = raf;
    return () => cancelAnimationFrame(raf);
  }, [phase, poseKey]);

  const pose = mixPose(family.start, family.end, tick);
  const view = family.view;

  return (
    <svg className="figure-stage" viewBox="0 0 300 220" role="img" aria-label={label || 'Exercise form figure'}>
      <rect x="0" y="0" width="300" height="220" rx="18" fill="#F7F1E8" />
      <Props props={family.props || []} />
      <BandLine props={family.props || []} pose={pose} />
      {(view === 'side' || view === 'floor' || view === 'dead') && <SideFigure pose={pose} props={family.props || []} />}
      {(view === 'front' || view === 'pallof') && pose.lShoulder && <FrontFigure pose={pose} />}
      {(family.props || []).includes('band-front') && pose.lHand && pose.rHand && (
        <path d={`M ${pose.lHand[0]} ${pose.lHand[1]} L ${pose.rHand[0]} ${pose.rHand[1]}`} fill="none" stroke="#DB2777" strokeWidth="3.6" strokeLinecap="round" />
      )}
      {view === 'quad' && <QuadFigure pose={pose} />}
      {view === 'push' && <PushFigure pose={pose} />}
      {view === 'sideplank' && (
        <g>
          <Capsule a={pose.hand} b={pose.hip} w={12} fill={TOP} />
          <Capsule a={pose.hip} b={pose.knee} w={13} fill={LEG} />
          <HeadSide c={pose.head} facing={-1} />
        </g>
      )}
      {view === 'child' && (
        <g>
          <Capsule a={pose.hip} b={pose.knee} w={14} fill={LEG} />
          <Capsule a={pose.hip} b={pose.head} w={20} fill={TOP} />
          <Capsule a={pose.head} b={pose.hand} w={8} fill={SKIN} />
          <HeadSide c={pose.head} facing={-1} />
        </g>
      )}
    </svg>
  );
}

export default function Figure({ poseKey, animate = true, label }) {
  return <FigureStage poseKey={poseKey} phase={animate ? 'loop' : 'start'} label={label} />;
}
