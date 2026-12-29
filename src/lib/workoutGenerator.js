/**
 * Deterministic workout generator for CoreBloom daily sessions.
 */

import {
  EXERCISES,
  getExerciseById,
  isExerciseAllowed,
} from '../data/exercises.js';
import {
  splitIndexForDate,
  toDateKey,
  weeksSince,
} from './dates.js';

export const WEEK_SPLIT = [
  {
    day: 0,
    id: 'lower-hinge',
    title: 'Lower Body Strength',
    intensity: 'hard',
    focus: ['glutes', 'hamstrings', 'hips', 'calves'],
    kind: 'strength',
  },
  {
    day: 1,
    id: 'upper-core',
    title: 'Upper Body and Core',
    intensity: 'hard',
    focus: ['back', 'chest', 'shoulders', 'core'],
    kind: 'strength',
  },
  {
    day: 2,
    id: 'conditioning-mobility',
    title: 'Conditioning and Mobility',
    intensity: 'easy',
    focus: ['full-body', 'hips', 'core'],
    kind: 'conditioning',
  },
  {
    day: 3,
    id: 'full-body',
    title: 'Full Body Strength',
    intensity: 'hard',
    focus: ['glutes', 'back', 'chest', 'core'],
    kind: 'strength',
  },
  {
    day: 4,
    id: 'lower-quad-glute',
    title: 'Lower Body Strength',
    intensity: 'moderate',
    focus: ['quads', 'glutes', 'calves'],
    kind: 'strength',
  },
  {
    day: 5,
    id: 'upper-circuit',
    title: 'Upper Body Circuit',
    intensity: 'moderate',
    focus: ['back', 'shoulders', 'core'],
    kind: 'conditioning',
  },
  {
    day: 6,
    id: 'recovery-strength',
    title: 'Recovery Strength and Mobility',
    intensity: 'easy',
    focus: ['hips', 'core', 'full-body'],
    kind: 'recovery',
  },
];

const WARMUP_POOL = [
  'diaphragmatic-breathing',
  'glute-bridge-warmup',
  'band-pull-apart',
  'marching-in-place',
  'cat-cow',
];

const COOLDOWN_POOL = [
  'breathing-cooldown',
  'figure-four-stretch',
  'foam-roll-glutes',
  'childs-pose',
];

const SPLIT_MAIN = {
  'lower-hinge': {
    block1: [
      ['hip-thrust', 'glute-bridge'],
      ['barbell-rdl', 'dumbbell-rdl', 'band-good-morning', 'kettlebell-deadlift'],
      ['chair-squat', 'box-squat', 'goblet-squat-comfortable'],
    ],
    block2: [
      ['dumbbell-low-step-up', 'low-step-up', 'chair-squat'],
      ['seated-calf-raise', 'calf-raise'],
      ['dead-bug', 'bird-dog'],
    ],
  },
  'upper-core': {
    block1: [
      ['barbell-row', 'dumbbell-row', 'band-row'],
      ['floor-press', 'band-chest-press', 'incline-push-up'],
      ['overhead-press', 'band-overhead-press'],
    ],
    block2: [
      ['band-pulldown', 'face-pull'],
      ['pallof-press', 'dead-bug'],
      ['farmer-carry', 'suitcase-carry'],
    ],
  },
  'conditioning-mobility': {
    block1: [
      ['chair-squat', 'wall-sit'],
      ['band-row', 'dumbbell-row'],
      ['hip-thrust', 'glute-bridge'],
    ],
    block2: [
      ['step-jacks', 'marching-in-place'],
      ['farmer-carry', 'suitcase-carry'],
      ['dead-bug', 'bird-dog'],
    ],
  },
  'full-body': {
    block1: [
      ['barbell-rdl', 'dumbbell-rdl', 'band-good-morning'],
      ['floor-press', 'band-chest-press', 'incline-push-up'],
      ['chair-squat', 'box-squat', 'goblet-squat-comfortable'],
    ],
    block2: [
      ['barbell-row', 'dumbbell-row', 'band-row'],
      ['hip-thrust', 'glute-bridge'],
      ['pallof-press', 'dead-bug'],
    ],
  },
  'lower-quad-glute': {
    block1: [
      ['chair-squat', 'slow-lowering-squat', 'box-squat'],
      ['wall-sit', 'spanish-squat'],
      ['band-tke', 'wall-sit'],
    ],
    block2: [
      ['dumbbell-low-step-up', 'low-step-up', 'chair-squat'],
      ['hip-thrust', 'glute-bridge'],
      ['seated-calf-raise', 'calf-raise'],
    ],
  },
  'upper-circuit': {
    block1: [
      ['band-row', 'dumbbell-row'],
      ['band-chest-press', 'incline-push-up', 'floor-press'],
      ['band-overhead-press', 'overhead-press'],
    ],
    block2: [
      ['face-pull', 'band-pull-apart'],
      ['pallof-press', 'dead-bug'],
      ['farmer-carry', 'suitcase-carry'],
    ],
  },
  'recovery-strength': {
    block1: [
      ['glute-bridge', 'hip-thrust'],
      ['chair-squat', 'wall-sit'],
      ['band-row', 'band-pull-apart'],
    ],
    block2: [
      ['dead-bug', 'dead-bug-breathing'],
      ['pallof-press', 'brace-hold'],
      ['seated-calf-raise', 'calf-raise'],
    ],
  },
};

function hashString(value) {
  const str = String(value);
  let h = 2166136261;
  for (let i = 0; i < str.length; i += 1) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function pickFrom(options, seed) {
  if (!options.length) {
    return null;
  }
  return options[hashString(seed) % options.length];
}

function normalizeReadiness(readiness) {
  if (readiness == null) {
    return 3;
  }
  if (typeof readiness === 'number') {
    return Math.min(5, Math.max(1, Math.round(readiness)));
  }
  if (typeof readiness === 'object') {
    const raw = readiness.energy ?? readiness.score ?? readiness.level ?? 3;
    return Math.min(5, Math.max(1, Math.round(Number(raw) || 3)));
  }
  return 3;
}

function resolveIntensity(split, energy, pelvicEase, kneePain) {
  let intensity = split.intensity;
  if (energy <= 2) {
    intensity = intensity === 'hard' ? 'moderate' : 'easy';
  } else if (energy >= 5 && intensity === 'easy') {
    intensity = 'moderate';
  }
  if (pelvicEase && intensity === 'hard') {
    intensity = 'moderate';
  }
  if (kneePain >= 6) {
    intensity = 'easy';
  } else if (kneePain >= 4 && intensity === 'hard') {
    intensity = 'moderate';
  }
  return intensity;
}

function effortFor(intensity, energy) {
  if (energy <= 2 || intensity === 'easy') {
    return 'RPE 5 to 6, stop with 4 reps in reserve';
  }
  if (intensity === 'moderate') {
    return 'RPE 6 to 7, stop with 3 reps in reserve';
  }
  return 'RPE 7 to 8, stop short of grinding failure';
}

function recentExerciseIds(history) {
  if (!Array.isArray(history) || history.length === 0) {
    return new Set();
  }
  const last = history[history.length - 1];
  const ids = new Set();
  const collect = (list) => {
    (list || []).forEach((item) => {
      if (item && item.exerciseId) {
        ids.add(item.exerciseId);
      }
    });
  };
  collect(last.warmup);
  collect(last.main);
  collect(last.cooldown);
  return ids;
}

function allowedCandidates(ids, profile) {
  return ids
    .map((id) => getExerciseById(id))
    .filter((item) => item && isExerciseAllowed(item, profile));
}

function chooseExercise(candidateIds, profile, seed, recentIds, usedIds) {
  let allowed = allowedCandidates(candidateIds, profile);
  if (!allowed.length) {
    allowed = EXERCISES.filter((item) => isExerciseAllowed(item, profile) && item.compound);
  }
  if (!allowed.length) {
    allowed = EXERCISES.filter((item) => isExerciseAllowed(item, profile));
  }
  const unusedToday = allowed.filter((item) => !usedIds.has(item.id));
  const fresh = unusedToday.filter((item) => !recentIds.has(item.id));
  const pool = fresh.length ? fresh : unusedToday.length ? unusedToday : allowed;
  const preferred = candidateIds
    .map((id) => pool.find((item) => item.id === id))
    .find(Boolean);
  return preferred || pickFrom(pool, seed);
}

function sortedDumbbells(profile) {
  const list = (((profile || {}).weights || {}).dumbbellLb || []).slice();
  return list.map(Number).filter((n) => Number.isFinite(n)).sort((a, b) => a - b);
}

function preferLoaded(candidateIds, profile) {
  const equipment = (profile || {}).equipment || {};
  const loaded = candidateIds.filter((id) => {
    const record = getExerciseById(id);
    if (!record) {
      return false;
    }
    return (record.equipment || []).some((item) => {
      if (item === 'dumbbells') return Boolean(equipment.dumbbells);
      if (item === 'barbell') return Boolean(equipment.barbell);
      if (item === 'kettlebell') return Boolean(equipment.kettlebell);
      return false;
    });
  });
  return loaded.length ? loaded : candidateIds;
}

export function suggestedLoad(exerciseRecord, profile, weekIndex, energy, intensity) {
  const equipment = exerciseRecord.equipment || [];
  if (equipment.includes('kettlebell')) {
    return 'kettlebell';
  }
  if (exerciseRecord.id === 'hip-thrust' && profile.equipment?.barbell) {
    const lb = ((profile.weights || {}).barbellLb) || 20;
    return `${lb} lb barbell`;
  }
  if (equipment.includes('barbell')) {
    const lb = ((profile.weights || {}).barbellLb) || 20;
    return `${lb} lb barbell`;
  }
  if (equipment.includes('dumbbells')) {
    const bells = sortedDumbbells(profile);
    if (!bells.length) {
      return 'dumbbells';
    }
    const isolation = !exerciseRecord.compound && /calf|curl|lateral/.test(exerciseRecord.id);
    let idx = isolation ? Math.max(0, bells.length - 2) : bells.length - 1;
    if (energy <= 2 || intensity === 'easy') {
      idx = Math.max(0, idx - 1);
    }
    if (profile.pelvicEase) {
      idx = 0;
    }
    const pair = ['dumbbell-rdl', 'dumbbell-row', 'floor-press', 'overhead-press', 'bicep-curl', 'lateral-raise', 'farmer-carry', 'dumbbell-low-step-up'];
    const noun = pair.includes(exerciseRecord.id) ? 'dumbbells' : 'dumbbell';
    return `${bells[idx]} lb ${noun}`;
  }
  if (equipment.includes('bands')) {
    if (weekIndex >= 4 && intensity === 'hard') {
      return 'medium band';
    }
    return 'light band';
  }
  return 'bodyweight';
}

function prescriptionFor(exerciseRecord, split, intensity, energy, weekIndex, pelvicEase) {
  const timed = exerciseRecord.tracking === 'seconds';
  let sets = intensity === 'hard' ? 4 : 3;
  if (energy <= 2) {
    sets = Math.max(2, sets - 1);
  }
  if (pelvicEase) {
    sets = Math.max(2, sets - 1);
  }

  let reps = 10;
  let seconds = 40;
  if (timed) {
    seconds = intensity === 'easy' ? 35 : 40;
    if (weekIndex >= 3) {
      seconds += 5;
    }
    if (energy <= 2) {
      seconds = Math.max(25, seconds - 5);
    }
  } else {
    reps = intensity === 'hard' ? 8 : intensity === 'easy' ? 12 : 10;
    if ((exerciseRecord.muscles || []).includes('calves')) {
      reps = Math.max(reps, 12);
    }
    if (weekIndex >= 1) {
      reps += 1;
    }
    if (weekIndex >= 4) {
      reps += 1;
    }
    if (energy <= 2) {
      reps = Math.max(8, reps - 2);
    }
  }

  let restSec = intensity === 'hard' ? 75 : intensity === 'moderate' ? 60 : 40;
  if (energy <= 2) {
    restSec += 15;
  }
  const muscles = exerciseRecord.muscles || [];
  if (muscles.includes('core') && !exerciseRecord.compound) {
    restSec = Math.min(restSec, 45);
  }
  if (String(exerciseRecord.id || '').includes('carry')) {
    restSec = Math.min(restSec, 50);
  }

  return { sets, reps: timed ? null : reps, seconds: timed ? seconds : null, restSec };
}

function toSessionExercise(exerciseRecord, prescription, load, effort, supersetGroup) {
  const item = {
    exerciseId: exerciseRecord.id,
    name: exerciseRecord.name,
    pose: exerciseRecord.pose,
    sets: prescription.sets,
    restSec: prescription.restSec,
    suggestedLoad: load,
    supersetGroup,
    effort,
    tracking: exerciseRecord.tracking,
    cues: exerciseRecord.cues.slice(),
  };
  if (prescription.seconds != null) {
    item.seconds = prescription.seconds;
  } else {
    item.reps = prescription.reps;
  }
  return item;
}

function workSeconds(item) {
  if (item.seconds != null) {
    return Number(item.seconds) || 0;
  }
  const reps = Number(item.reps) || 8;
  const perRep = item.tracking === 'reps-each-side' ? 6 : 3;
  return reps * perRep;
}

function itemMinutes(item) {
  const sets = Number(item.sets) || 1;
  const work = workSeconds(item);
  const rest = Number(item.restSec) || 0;
  const totalSec = sets * work + Math.max(0, sets - 1) * rest;
  return totalSec / 60;
}

export function estimateMinutes(session) {
  if (!session) {
    return 0;
  }
  const warmup = session.warmup || [];
  const main = session.main || [];
  const cooldown = session.cooldown || [];
  let minutes = 0;
  warmup.forEach((item) => {
    minutes += itemMinutes(item);
  });
  main.forEach((item) => {
    minutes += itemMinutes(item);
  });
  cooldown.forEach((item) => {
    minutes += itemMinutes(item);
  });
  const transitions = (warmup.length + main.length + cooldown.length) * 0.4;
  const overhead = 3;
  return Math.round((minutes + transitions + overhead) * 10) / 10;
}

function restPadCap(item, intensity) {
  const id = String(item.exerciseId || '');
  if (id.includes('carry')) {
    return 50;
  }
  const record = getExerciseById(item.exerciseId);
  const muscles = record?.muscles || [];
  if (muscles.includes('core') && !record?.compound) {
    return 45;
  }
  if (intensity === 'easy') {
    return 50;
  }
  if (intensity === 'moderate') {
    return 70;
  }
  return 90;
}

function padSessionToForty(session) {
  let guard = 0;
  while (estimateMinutes(session) < 40 && guard < 80) {
    const mainTimed = session.main.find((item) => item.seconds != null && item.seconds < 50);
    const mainReps = session.main.find((item) => item.reps != null && item.reps < 12);
    const mainRest = session.main.find((item) => item.restSec < restPadCap(item, session.intensity));
    const warmupTimed = session.warmup.find((item) => item.seconds != null && item.seconds < 45);
    const cooldownTimed = session.cooldown.find((item) => item.seconds != null && item.seconds < 45);
    if (mainTimed) {
      mainTimed.seconds += 5;
    } else if (mainReps) {
      mainReps.reps += 1;
    } else if (mainRest) {
      mainRest.restSec += 5;
    } else if (warmupTimed) {
      warmupTimed.seconds += 5;
    } else if (cooldownTimed) {
      cooldownTimed.seconds += 5;
    } else {
      break;
    }
    guard += 1;
  }
  while (estimateMinutes(session) < 40 && guard < 120) {
    const target = session.main.find((item) => item.restSec < restPadCap(item, session.intensity))
      || session.main.find((item) => item.seconds != null && item.seconds < 55)
      || session.main.find((item) => item.reps != null && item.reps < 15)
      || session.warmup.find((item) => item.seconds != null && item.seconds < 50);
    if (!target) {
      break;
    }
    if (target.reps != null && target.reps < 15 && target.restSec >= restPadCap(target, session.intensity)) {
      target.reps += 1;
    } else if (target.seconds != null && (target.restSec >= restPadCap(target, session.intensity) || target.sets === 1)) {
      target.seconds += 5;
    } else {
      target.restSec += 5;
    }
    guard += 1;
  }
  session.estimatedMinutes = estimateMinutes(session);
  return session;
}

function sessionCues(profile, intensity, effort) {
  const cues = [
    'Move with control and stop short of grinding failure.',
    `Target effort: ${effort}.`,
    'Keep 2 to 3 reps in reserve on strength sets.',
  ];
  if (profile.kneeFriendly) {
    cues.push('Knee-friendly workouts are on: use a comfortable depth and skip jumping, running, and deep loaded lunges.');
  }
  if (Number(profile.kneePain) >= 4) {
    cues.push('Joint comfort is lower today, so the session stays lighter and swaps are ready.');
  }
  if (profile.postpartumCore) {
    cues.push('Gentler core workouts are on: favor breathing, bracing, dead bugs, bird dogs, and Pallof presses.');
  }
  if (profile.dizzinessCare) {
    cues.push('Stand-up reminders are on: stand slowly, drink water between blocks, and breathe out as you lift.');
  }
  if (profile.pelvicEase) {
    cues.push('The lighter core and hip option is on: reduce load, shorten range, and use the easier swap if needed.');
  }
  if (intensity === 'easy') {
    cues.push('This is a lighter day. Keep the pace conversational and finish feeling capable.');
  }
  return cues;
}

function buildTimedMove(exerciseRecord, seconds, restSec, load) {
  return {
    exerciseId: exerciseRecord.id,
    name: exerciseRecord.name,
    pose: exerciseRecord.pose,
    sets: 1,
    seconds,
    restSec,
    suggestedLoad: load,
    supersetGroup: null,
    effort: 'easy',
    tracking: exerciseRecord.tracking === 'reps' ? 'seconds' : exerciseRecord.tracking,
    cues: exerciseRecord.cues.slice(),
  };
}

function pickPoolMoves(pool, profile, seed, count, recentIds) {
  const picked = [];
  const used = new Set();
  for (let i = 0; i < pool.length && picked.length < count; i += 1) {
    const rotated = pool[(hashString(`${seed}-${i}`) + i) % pool.length];
    const record = getExerciseById(rotated);
    if (!record || used.has(record.id) || !isExerciseAllowed(record, profile)) {
      continue;
    }
    used.add(record.id);
    picked.push(record);
  }
  if (picked.length < count) {
    pool.forEach((id) => {
      if (picked.length >= count) {
        return;
      }
      const record = getExerciseById(id);
      if (!record || used.has(record.id) || !isExerciseAllowed(record, profile)) {
        return;
      }
      used.add(record.id);
      picked.push(record);
    });
  }
  return picked;
}

export function getSwap(exerciseId, profile) {
  const original = getExerciseById(exerciseId);
  if (!original) {
    return null;
  }
  const p = profile || {};
  const tryIds = [...(original.swaps || [])];
  for (let i = 0; i < tryIds.length; i += 1) {
    const candidate = getExerciseById(tryIds[i]);
    if (candidate && candidate.id !== original.id && isExerciseAllowed(candidate, p)) {
      return candidate;
    }
  }
  const fallback = EXERCISES.find((item) => {
    if (item.id === original.id || !isExerciseAllowed(item, p)) {
      return false;
    }
    return item.muscles.some((muscle) => original.muscles.includes(muscle));
  });
  if (fallback) {
    return fallback;
  }
  if (isExerciseAllowed(original, p)) {
    return original;
  }
  return EXERCISES.find((item) => isExerciseAllowed(item, p)) || null;
}

function buildMainBlock(slotLists, profile, dateKey, splitId, blockKey, recentIds, intensity, energy, weekIndex, usedIds) {
  const items = [];
  slotLists.forEach((candidates, index) => {
    const chosen = chooseExercise(
      preferLoaded(candidates, profile),
      profile,
      `${dateKey}|${splitId}|${blockKey}|${index}`,
      recentIds,
      usedIds,
    );
    if (!chosen) {
      return;
    }
    const prescription = prescriptionFor(
      chosen,
      WEEK_SPLIT.find((d) => d.id === splitId),
      intensity,
      energy,
      weekIndex,
      profile.pelvicEase,
    );
    const load = suggestedLoad(chosen, profile, weekIndex, energy, intensity);
    const effort = effortFor(intensity, energy);
    const group = `${blockKey}${(index % 2) + 1}`;
    usedIds.add(chosen.id);
    items.push(toSessionExercise(chosen, prescription, load, effort, group));
  });
  return items;
}

export function generateWorkout({ date, profile, readiness, history } = {}) {
  const p = profile || {};
  const dateKey = toDateKey(date || p.programStartDate || '2026-01-05');
  const start = p.programStartDate || dateKey;
  const split = WEEK_SPLIT[splitIndexForDate(dateKey, start)];
  const weekIndex = weeksSince(start, dateKey);
  const energy = normalizeReadiness(readiness);
  const kneePain = readiness && typeof readiness === 'object' ? Number(readiness.kneePain) || 0 : 0;
  const intensity = resolveIntensity(split, energy, Boolean(p.pelvicEase), kneePain);
  const sessionProfile = { ...p, kneePain };
  const effort = effortFor(intensity, energy);
  const recentIds = recentExerciseIds(history);
  const plan = SPLIT_MAIN[split.id];

  const warmupRecords = pickPoolMoves(WARMUP_POOL, p, `${dateKey}-warmup`, 3, recentIds);
  const cooldownRecords = pickPoolMoves(COOLDOWN_POOL, p, `${dateKey}-cooldown`, 3, recentIds);

  const warmup = warmupRecords.map((record) => {
    const seconds = record.tracking === 'seconds' ? 45 : 40;
    return buildTimedMove(record, seconds, 15, suggestedLoad(record, p, weekIndex, energy, intensity));
  });

  const usedIds = new Set();
  const block1 = buildMainBlock(plan.block1, p, dateKey, split.id, 'A', recentIds, intensity, energy, weekIndex, usedIds);
  const block2 = buildMainBlock(plan.block2, p, dateKey, split.id, 'B', recentIds, intensity, energy, weekIndex, usedIds);
  const main = [...block1, ...block2];

  const cooldown = cooldownRecords.map((record) => {
    const seconds = 40;
    return buildTimedMove(record, seconds, 10, suggestedLoad(record, p, weekIndex, energy, intensity));
  });

  const session = {
    id: `${dateKey}-${split.id}`,
    date: dateKey,
    splitDay: split.id,
    title: split.title,
    intensity,
    estimatedMinutes: 0,
    warmup,
    main,
    cooldown,
    blocks: [
      { id: 'block-1', title: 'Block 1', exercises: block1 },
      { id: 'block-2', title: 'Block 2', exercises: block2 },
    ],
    cues: sessionCues(sessionProfile, intensity, effort),
    weekIndex,
    effort,
  };

  padSessionToForty(session);
  session.blocks[0].exercises = session.main.filter((item) => String(item.supersetGroup || '').startsWith('A'));
  session.blocks[1].exercises = session.main.filter((item) => String(item.supersetGroup || '').startsWith('B'));
  session.estimatedMinutes = estimateMinutes(session);
  return session;
}

export function collectSessionExerciseIds(session) {
  const ids = [];
  ['warmup', 'main', 'cooldown'].forEach((key) => {
    (session[key] || []).forEach((item) => {
      if (item && item.exerciseId) {
        ids.push(item.exerciseId);
      }
    });
  });
  return ids;
}
