import { describe, expect, it } from 'vitest';
import { getExerciseById } from '../src/data/exercises.js';
import { consecutiveDateKeys } from '../src/lib/dates.js';
import {
  WEEK_SPLIT,
  collectSessionExerciseIds,
  estimateMinutes,
  generateWorkout,
  getSwap,
} from '../src/lib/workoutGenerator.js';

const sampleProfile = {
  age: 35,
  heightCm: 165,
  weightKg: 75,
  sex: 'female',
  activity: 'moderate',
  kneeFriendly: true,
  postpartumCore: true,
  dizzinessCare: true,
  pelvicEase: false,
  equipment: {
    dumbbells: true,
    barbell: true,
    bands: true,
    doorAnchor: true,
    mats: true,
    roller: true,
    kettlebell: false,
  },
  weights: { dumbbellLb: [8, 10, 12], barbellLb: 20 },
  programStartDate: '2026-01-05',
  adultServings: 2,
  littleKidServings: 2,
};

function sessionRecords(session) {
  return collectSessionExerciseIds(session).map((id) => getExerciseById(id));
}

describe('workout generator', () => {
  it('exports a 7-day WEEK_SPLIT', () => {
    expect(WEEK_SPLIT).toHaveLength(7);
    WEEK_SPLIT.forEach((day, index) => {
      expect(day.day).toBe(index);
      expect(day.id).toBeTruthy();
      expect(day.title).toBeTruthy();
    });
  });

  it('builds sessions of at least 40 minutes across 14 consecutive days', () => {
    const dates = consecutiveDateKeys(sampleProfile.programStartDate, 14);
    dates.forEach((date) => {
      const session = generateWorkout({
        date,
        profile: sampleProfile,
        readiness: { energy: 3 },
        history: [],
      });
      expect(session.estimatedMinutes).toBeGreaterThanOrEqual(40);
      expect(estimateMinutes(session)).toBeGreaterThanOrEqual(40);
      expect(session.warmup.length).toBeGreaterThan(0);
      expect(session.main.length).toBeGreaterThan(0);
      expect(session.main.length).toBeLessThanOrEqual(6);
      expect(session.warmup.length + session.main.length + session.cooldown.length).toBeLessThanOrEqual(12);
      expect(session.cooldown.length).toBeGreaterThan(0);
      expect(session.blocks).toHaveLength(2);
      expect(session.id).toBeTruthy();
      expect(session.date).toBe(date);
      expect(session.splitDay).toBeTruthy();
      expect(session.title).toBeTruthy();
      expect(session.intensity).toBeTruthy();
      expect(session.cues.length).toBeGreaterThan(0);
      session.main.forEach((item) => {
        expect(item.sets).toBeGreaterThan(0);
        expect(item.reps != null || item.seconds != null).toBe(true);
        expect(item.restSec).toBeGreaterThanOrEqual(0);
        expect(item.suggestedLoad).toBeTruthy();
        expect(item.supersetGroup).toBeTruthy();
      });
    });
  });

  it('returns the same workout for the same inputs', () => {
    const input = {
      date: '2026-01-08',
      profile: sampleProfile,
      readiness: { energy: 4 },
      history: [],
    };
    const a = generateWorkout(input);
    const b = generateWorkout(input);
    expect(a).toEqual(b);
  });

  it('never includes knee-unsafe moves when kneeFriendly is true', () => {
    const dates = consecutiveDateKeys(sampleProfile.programStartDate, 14);
    dates.forEach((date) => {
      const session = generateWorkout({
        date,
        profile: { ...sampleProfile, kneeFriendly: true },
        readiness: 3,
        history: [],
      });
      sessionRecords(session).forEach((record) => {
        expect(record).toBeTruthy();
        expect(record.kneeUnsafe).toBe(false);
        expect(record.deepKneeFlexion).toBe(false);
        expect(record.twistPlanted).toBe(false);
        expect(record.impact).not.toBe('high');
      });
    });
  });

  it('never includes crunches or sit-ups when postpartumCore is true', () => {
    const dates = consecutiveDateKeys(sampleProfile.programStartDate, 14);
    dates.forEach((date) => {
      const session = generateWorkout({
        date,
        profile: { ...sampleProfile, postpartumCore: true },
        readiness: 3,
        history: [],
      });
      sessionRecords(session).forEach((record) => {
        expect(record.crunchLike).toBe(false);
        expect(record.name.toLowerCase()).not.toMatch(/crunch|sit-up|sit up/);
      });
      const names = collectSessionExerciseIds(session).join(' ');
      expect(names).not.toMatch(/crunch|sit-up/);
    });
  });

  it('returns a profile-safe swap for each library exercise', () => {
    const swap = getSwap('reverse-lunge', sampleProfile);
    expect(swap).toBeTruthy();
    expect(swap.kneeUnsafe).toBe(false);
    const crunchSwap = getSwap('crunch', sampleProfile);
    expect(crunchSwap.crunchLike).toBe(false);
  });

  it('includes dizziness cues when dizzinessCare is on', () => {
    const session = generateWorkout({
      date: '2026-01-05',
      profile: sampleProfile,
      readiness: 3,
      history: [],
    });
    const text = session.cues.join(' ').toLowerCase();
    expect(text).toContain('stand slowly');
    expect(text).toContain('drink water');
    expect(text).toContain('breathe out');
  });

  it('prefers loaded compound work on hard days when weights are available', () => {
    const session = generateWorkout({
      date: '2026-12-29',
      profile: { ...sampleProfile, programStartDate: '2026-12-29' },
      readiness: { energy: 3 },
      history: [],
    });
    const names = session.main.map((item) => item.name).join(' ');
    expect(names).toMatch(/Barbell Romanian Deadlift/);
    expect(names).toMatch(/Hip Thrust/);
    session.main.forEach((item) => {
      if (item.exerciseId === 'hip-thrust' || item.exerciseId === 'barbell-rdl') {
        expect(item.suggestedLoad).toMatch(/barbell/);
      }
      if (item.exerciseId === 'box-squat' || item.exerciseId === 'dumbbell-low-step-up') {
        expect(item.suggestedLoad).toMatch(/12 lb/);
      }
    });
    expect(session.estimatedMinutes).toBeGreaterThanOrEqual(40);
    expect(session.estimatedMinutes).toBeLessThanOrEqual(58);
    session.main.forEach((item) => {
      expect(item.sets).toBeLessThanOrEqual(4);
    });
  });

  it('eases a hard day when knee discomfort is elevated', () => {
    const session = generateWorkout({
      date: '2026-12-29',
      profile: { ...sampleProfile, programStartDate: '2026-12-29' },
      readiness: { energy: 3, kneePain: 5 },
      history: [],
    });
    expect(session.intensity).toBe('moderate');
    expect(session.cues.join(' ')).toMatch(/joint comfort is lower today/i);
    session.main.forEach((item) => {
      expect(item.sets).toBe(3);
    });
  });

  it('keeps easy-day cooldown holds from ballooning just to fill time', () => {
    const session = generateWorkout({
      date: '2026-12-31',
      profile: { ...sampleProfile, programStartDate: '2026-12-29' },
      readiness: { energy: 3 },
      history: [],
    });
    expect(session.estimatedMinutes).toBeGreaterThanOrEqual(40);
    session.cooldown.forEach((item) => {
      expect(item.seconds).toBeLessThanOrEqual(45);
    });
    session.main.forEach((item) => {
      expect(item.restSec).toBeLessThanOrEqual(55);
    });
    const deadBug = session.main.find((item) => item.exerciseId === 'dead-bug');
    if (deadBug) {
      expect(deadBug.restSec).toBeLessThanOrEqual(45);
    }
    const recovery = generateWorkout({
      date: '2027-01-04',
      profile: { ...sampleProfile, programStartDate: '2026-12-29' },
      readiness: { energy: 3 },
      history: [],
    });
    recovery.main.forEach((item) => {
      const record = getExerciseById(item.exerciseId);
      if ((record.muscles || []).includes('core') && !record.compound) {
        expect(item.restSec).toBeLessThanOrEqual(45);
      }
      if (String(item.exerciseId).includes('carry')) {
        expect(item.restSec).toBeLessThanOrEqual(50);
      }
    });
  });

  it('lowers intensity when readiness is low', () => {
    const hardDay = generateWorkout({
      date: '2026-01-05',
      profile: sampleProfile,
      readiness: { energy: 5 },
      history: [],
    });
    const easyDay = generateWorkout({
      date: '2026-01-05',
      profile: sampleProfile,
      readiness: { energy: 1 },
      history: [],
    });
    expect(hardDay.intensity).toBe('hard');
    expect(['easy', 'moderate']).toContain(easyDay.intensity);
  });
});
