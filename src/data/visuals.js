/**
 * Licensed stills used only when the frame shows the full body and the named move.
 * Everkinetic, CC BY-SA 4.0. See public/licenses and CREDITS.md.
 */

export const LICENSED_VISUALS = {
  'glute-bridge': {
    start: '/exercises/glute-bridge-start.png',
    end: '/exercises/glute-bridge-end.png',
    credit: 'Everkinetic, CC BY-SA 4.0',
  },
  'glute-bridge-warmup': {
    start: '/exercises/glute-bridge-start.png',
    end: '/exercises/glute-bridge-end.png',
    credit: 'Everkinetic, CC BY-SA 4.0',
  },
};

export const EXERCISE_PROPS = {
  'dumbbell-rdl': ['dumbbell'],
  'barbell-rdl': ['barbell'],
  'barbell-row': ['barbell'],
  'dumbbell-row': ['dumbbell-single', 'bench'],
  'band-good-morning': ['band-back'],
  'kettlebell-deadlift': ['kettlebell'],
  'kettlebell-swing': ['kettlebell'],
  'goblet-squat-comfortable': ['dumbbell-chest'],
  'goblet-squat-deep': ['dumbbell-chest'],
  'chair-squat': ['chair'],
  'box-squat': ['chair', 'dumbbell-chest'],
  'slow-lowering-squat': ['chair'],
  'wall-sit': ['wall'],
  'spanish-squat': ['band-knees', 'door'],
  'band-tke': ['band-knees', 'door'],
  'low-step-up': ['step'],
  'dumbbell-low-step-up': ['step', 'dumbbell'],
  'band-hamstring-curl': ['mat', 'door', 'band-ankle'],
  'monster-walk': ['band-knees'],
  'band-row': ['door', 'band-hands'],
  'band-chest-press': ['door', 'band-hands'],
  'band-pulldown': ['door', 'band-high'],
  'face-pull': ['door', 'band-hands'],
  'band-overhead-press': ['band-hands'],
  'band-curl': ['band-hands'],
  'tricep-extension': ['door', 'band-tricep'],
  'band-high-pull': ['band-hands'],
  'band-pull-apart': ['band-hands'],
  'band-high-pull': ['band-hands'],
  'pallof-press': ['door', 'band-pallof'],
  'overhead-press': ['dumbbell'],
  'bicep-curl': ['dumbbell'],
  'lateral-raise': ['dumbbell'],
  'farmer-carry': ['dumbbell'],
  'suitcase-carry': ['dumbbell-single'],
  'floor-press': ['mat', 'dumbbell'],
  'hip-thrust': ['mat', 'bench-thrust', 'dumbbell-hips'],
  'foam-roll-glutes': ['mat', 'roller'],
  'foam-roll-upper-back': ['mat', 'roller'],
  'calf-raise': ['wall'],
  'seated-calf-raise': ['dumbbell-lap', 'chair'],
};

export function getLicensedVisual(exerciseId) {
  return LICENSED_VISUALS[exerciseId] || null;
}

export function getExerciseProps(exerciseId, fallback = []) {
  return EXERCISE_PROPS[exerciseId] || fallback;
}
