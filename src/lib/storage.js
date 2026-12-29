/**
 * Namespaced localStorage helpers with JSON parse fallbacks.
 */

export const STORAGE_KEYS = {
  profile: 'corebloom.profile',
  history: 'corebloom.history',
  session: 'corebloom.session',
  foodLog: 'corebloom.foodLog',
  mealPlan: 'corebloom.mealPlan',
  settings: 'corebloom.settings',
  customFoods: 'corebloom.customFoods',
  favoriteFoods: 'corebloom.favoriteFoods',
};

function canUseStorage() {
  try {
    return typeof localStorage !== 'undefined' && localStorage != null;
  } catch (err) {
    return false;
  }
}

export function readJson(key, fallback) {
  if (!canUseStorage()) {
    return fallback;
  }
  try {
    const raw = localStorage.getItem(key);
    if (raw == null || raw === '') {
      return fallback;
    }
    return JSON.parse(raw);
  } catch (err) {
    return fallback;
  }
}

export function writeJson(key, value) {
  if (!canUseStorage()) {
    return false;
  }
  try {
    localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch (err) {
    return false;
  }
}

export function removeKey(key) {
  if (!canUseStorage()) {
    return false;
  }
  try {
    localStorage.removeItem(key);
    return true;
  } catch (err) {
    return false;
  }
}

export function defaultProfile() {
  return {
    name: '',
    age: 35,
    heightCm: 165,
    weightKg: 75,
    sex: 'female',
    activity: 'moderate',
    kneeFriendly: false,
    postpartumCore: false,
    dizzinessCare: false,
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
    weights: {
      dumbbellLb: [8, 10, 12],
      barbellLb: 20,
    },
    programStartDate: '2026-01-05',
    adultServings: 2,
    littleKidServings: 2,
  };
}

export function defaultSettings() {
  return {
    units: 'imperial',
    kettlebellEnabled: false,
  };
}

export function loadProfile() {
  const stored = readJson(STORAGE_KEYS.profile, null);
  if (!stored || typeof stored !== 'object') {
    return defaultProfile();
  }
  const defaults = defaultProfile();
  return {
    ...defaults,
    ...stored,
    equipment: { ...defaults.equipment, ...(stored.equipment || {}) },
    weights: { ...defaults.weights, ...(stored.weights || {}) },
  };
}

export function saveProfile(profile) {
  return writeJson(STORAGE_KEYS.profile, profile);
}

export function loadHistory() {
  const stored = readJson(STORAGE_KEYS.history, []);
  return Array.isArray(stored) ? stored : [];
}

export function saveHistory(history) {
  return writeJson(STORAGE_KEYS.history, Array.isArray(history) ? history : []);
}

export function loadSession() {
  return readJson(STORAGE_KEYS.session, null);
}

export function saveSession(session) {
  return writeJson(STORAGE_KEYS.session, session);
}

export function loadFoodLog() {
  const stored = readJson(STORAGE_KEYS.foodLog, []);
  return Array.isArray(stored) ? stored : [];
}

export function saveFoodLog(foodLog) {
  return writeJson(STORAGE_KEYS.foodLog, Array.isArray(foodLog) ? foodLog : []);
}

export function loadMealPlan() {
  return readJson(STORAGE_KEYS.mealPlan, null);
}

export function saveMealPlan(mealPlan) {
  return writeJson(STORAGE_KEYS.mealPlan, mealPlan);
}

export function loadCustomFoods() {
  const stored = readJson(STORAGE_KEYS.customFoods, []);
  return Array.isArray(stored) ? stored : [];
}

export function saveCustomFoods(foods) {
  return writeJson(STORAGE_KEYS.customFoods, Array.isArray(foods) ? foods : []);
}

export function loadFavoriteFoods() {
  const stored = readJson(STORAGE_KEYS.favoriteFoods, []);
  return Array.isArray(stored) ? stored : [];
}

export function saveFavoriteFoods(ids) {
  return writeJson(STORAGE_KEYS.favoriteFoods, Array.isArray(ids) ? ids : []);
}

export function loadSettings() {
  const stored = readJson(STORAGE_KEYS.settings, null);
  if (!stored || typeof stored !== 'object') {
    return defaultSettings();
  }
  return { ...defaultSettings(), ...stored };
}

export function saveSettings(settings) {
  return writeJson(STORAGE_KEYS.settings, settings);
}
