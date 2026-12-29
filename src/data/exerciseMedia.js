/**
 * Animated form guides from the Open Exercises Dataset.
 * Files are bundled under public/exercises so the app does not hotlink.
 *
 * match: "exact" when the animation is the same move and equipment.
 * match: "nearest" when the library has no accurate animation.
 */

export const EXERCISE_MEDIA_CREDIT = {
  name: 'Open Exercises Dataset',
  author: 'Laurent Wu',
  url: 'https://github.com/laurentwu/open-exercises-dataset',
  license: 'CC BY 4.0',
  licenseUrl: 'https://creativecommons.org/licenses/by/4.0/',
};

function media(mediaId, label, match = 'exact') {
  return { mediaId, label, match };
}

export const EXERCISE_MEDIA = {
  'diaphragmatic-breathing': media('supine-pelvic-tilt', 'Supine Pelvic Tilt', 'nearest'),
  'dead-bug-breathing': media('dead-bug', 'Dead Bug'),
  'brace-hold': media('standing-pelvic-tilt', 'Standing Pelvic Tilt', 'nearest'),
  'cat-cow': media('cat-cow', 'Cat-Cow'),
  'hip-circles': media('hip-circle', 'Hip Circle'),
  'ankle-rocks': media('knee-to-wall-ankle-mobilization', 'Knee-to-Wall Ankle Mobilization'),
  'arm-circles': media('arm-circle', 'Arm Circle'),
  'thoracic-opener': media('thoracic-open-book', 'Thoracic Open Book'),
  'band-pull-apart': media('band-pull-apart', 'Band Pull-Apart'),
  'marching-in-place': media('high-knee', 'High Knee', 'nearest'),
  'glute-bridge-warmup': media('glute-bridge', 'Glute Bridge'),
  'foam-roll-upper-back': media('foam-roller-upper-back-roll', 'Foam Roller Upper Back Roll'),
  'hip-thrust': media('dumbbell-hip-thrust', 'Dumbbell Hip Thrust'),
  'glute-bridge': media('glute-bridge', 'Glute Bridge'),
  'single-leg-glute-bridge': media('single-leg-glute-bridge', 'Single-Leg Glute Bridge'),
  'dumbbell-rdl': media('dumbbell-romanian-deadlift', 'Dumbbell Romanian Deadlift'),
  'barbell-rdl': media('barbell-romanian-deadlift', 'Barbell Romanian Deadlift'),
  'band-good-morning': media('band-good-morning', 'Band Good Morning'),
  'kettlebell-deadlift': media('kettlebell-deadlift', 'Kettlebell Deadlift'),
  'chair-squat': media('sit-to-stand', 'Sit-to-Stand'),
  'box-squat': media('dumbbell-box-squat', 'Dumbbell Box Squat'),
  'goblet-squat-comfortable': media('dumbbell-goblet-squat', 'Dumbbell Goblet Squat'),
  'wall-sit': media('wall-sit', 'Wall Sit'),
  'spanish-squat': media('band-spanish-squat', 'Band Spanish Squat'),
  'band-tke': media('band-terminal-knee-extension', 'Band Terminal Knee Extension'),
  'low-step-up': media('step-up', 'Step-Up'),
  'dumbbell-low-step-up': media('dumbbell-step-up', 'Dumbbell Step-Up'),
  'calf-raise': media('bodyweight-standing-calf-raise', 'Bodyweight Standing Calf Raise'),
  'seated-calf-raise': media('dumbbell-seated-calf-raise', 'Dumbbell Seated Calf Raise'),
  'band-hamstring-curl': media('dumbbell-lying-leg-curl', 'Dumbbell Lying Leg Curl', 'nearest'),
  clamshell: media('band-clamshell', 'Band Clamshell'),
  'side-lying-abduction': media('side-lying-hip-abduction', 'Side-Lying Hip Abduction'),
  'monster-walk': media('band-monster-walk', 'Band Monster Walk'),
  'slow-lowering-squat': media('sit-to-stand', 'Sit-to-Stand', 'nearest'),
  'dumbbell-row': media('dumbbell-bent-over-row', 'Dumbbell Bent-Over Row'),
  'barbell-row': media('barbell-bent-over-row', 'Barbell Bent-Over Row'),
  'band-row': media('band-row', 'Band Row'),
  'floor-press': media('dumbbell-floor-press', 'Dumbbell Floor Press'),
  'band-chest-press': media('band-seated-chest-press', 'Band Seated Chest Press', 'nearest'),
  'incline-push-up': media('incline-push-up', 'Incline Push-Up'),
  'overhead-press': media('dumbbell-shoulder-press', 'Dumbbell Shoulder Press'),
  'band-overhead-press': media('band-shoulder-press', 'Band Shoulder Press'),
  'band-pulldown': media('band-close-grip-pulldown', 'Band Close-Grip Pulldown'),
  'face-pull': media('band-face-pull', 'Band Face Pull'),
  'bicep-curl': media('dumbbell-curl', 'Dumbbell Curl'),
  'band-curl': media('band-alternating-curl', 'Band Alternating Curl'),
  'tricep-extension': media('band-overhead-triceps-extension', 'Band Overhead Triceps Extension'),
  'lateral-raise': media('dumbbell-lateral-raise', 'Dumbbell Lateral Raise'),
  'farmer-carry': media('dumbbell-farmers-walk', "Dumbbell Farmer's Walk"),
  'suitcase-carry': media('dumbbell-suitcase-carry', 'Dumbbell Suitcase Carry'),
  'dead-bug': media('dead-bug', 'Dead Bug'),
  'bird-dog': media('bird-dog', 'Bird Dog'),
  'pallof-press': media('band-pallof-press', 'Band Pallof Press'),
  plank: media('plank', 'Plank'),
  'knee-plank': media('kneeling-plank', 'Kneeling Plank'),
  'side-plank': media('side-plank', 'Side Plank'),
  'step-jacks': media('jumping-jack', 'Jumping Jack', 'nearest'),
  'band-punches': media('band-serratus-punch', 'Band Serratus Punch'),
  'shadow-box': media('shadowboxing', 'Shadowboxing'),
  'band-high-pull': media('band-face-pull', 'Band Face Pull', 'nearest'),
  'kettlebell-swing': media('kettlebell-swing', 'Kettlebell Swing'),
  'childs-pose': media('childs-pose', "Child's Pose"),
  'figure-four-stretch': media('lying-figure-four-stretch', 'Lying Figure-Four Stretch'),
  'hamstring-stretch': media('lying-hamstring-stretch', 'Lying Hamstring Stretch'),
  'chest-opener': media('standing-chest-stretch', 'Standing Chest Stretch'),
  'standing-hip-flexor-stretch': media('kneeling-hip-flexor-stretch', 'Kneeling Hip Flexor Stretch', 'nearest'),
  'foam-roll-glutes': media('foam-roller-glute-roll', 'Foam Roller Glute Roll'),
  'breathing-cooldown': media('supine-pelvic-tilt', 'Supine Pelvic Tilt', 'nearest'),
  'bodyweight-squat-deep': media('bodyweight-squat', 'Bodyweight Squat'),
  'goblet-squat-deep': media('dumbbell-goblet-squat', 'Dumbbell Goblet Squat'),
  'reverse-lunge': media('reverse-lunge', 'Reverse Lunge'),
  'walking-lunge': media('walking-lunge', 'Walking Lunge'),
  'split-squat': media('split-squat', 'Split Squat'),
  'jump-squat': media('jump-squat', 'Jump Squat'),
  'jumping-jack': media('jumping-jack', 'Jumping Jack'),
  'running-in-place': media('high-knee', 'High Knee', 'nearest'),
  burpee: media('burpee', 'Burpee'),
  'rotational-lunge': media('lunge-with-twist', 'Lunge with Twist'),
  crunch: media('crunch', 'Crunch'),
  'sit-up': media('sit-up', 'Sit-Up'),
  'bicycle-crunch': media('bicycle-crunch', 'Bicycle Crunch'),
  'russian-twist': media('russian-twist', 'Russian Twist'),
};

export function getExerciseMedia(exerciseId, profile) {
  if (exerciseId === 'hip-thrust' && profile?.equipment?.barbell) {
    return { mediaId: 'barbell-hip-thrust', label: 'Barbell Hip Thrust', match: 'exact' };
  }
  return EXERCISE_MEDIA[exerciseId] || null;
}

export function exerciseMediaSrc(exerciseId, profile) {
  const item = getExerciseMedia(exerciseId, profile);
  return item ? `/exercises/${item.mediaId}.webp` : null;
}

export function uniqueMediaIds() {
  const ids = Object.values(EXERCISE_MEDIA).map((item) => item.mediaId);
  ids.push('barbell-hip-thrust');
  return [...new Set(ids)];
}
