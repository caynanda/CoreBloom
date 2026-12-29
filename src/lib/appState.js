import { toDateKey } from './dates.js';
import { buildScaledDayPlan } from './nutrition.js';
import {
  STORAGE_KEYS,
  defaultProfile,
  loadFoodLog,
  loadHistory,
  loadMealPlan,
  loadProfile,
  loadSession,
  readJson,
  saveFoodLog,
  saveHistory,
  saveMealPlan,
  saveProfile,
  saveSession,
  writeJson,
} from './storage.js';

const ONBOARD_KEY = 'corebloom.onboarded';
const READINESS_KEY = 'corebloom.readiness';

export function isOnboarded() {
  return readJson(ONBOARD_KEY, false) === true;
}

export function setOnboarded(value) {
  writeJson(ONBOARD_KEY, Boolean(value));
}

export function getProfile() {
  return loadProfile();
}

export function updateProfile(patch) {
  const next = { ...getProfile(), ...patch };
  saveProfile(next);
  return next;
}

export function getMealPlan() {
  const stored = loadMealPlan();
  if (stored && stored.breakfast) {
    return stored;
  }
  const plan = {
    breakfast: 'oatmeal-banana-pb',
    lunch: 'turkey-cheddar-wrap',
    snack: 'apple-cheddar',
    dinner: 'baked-chicken-rice',
    locked: true,
  };
  saveMealPlan(plan);
  return plan;
}

export function updateMealPlan(patch) {
  const next = { ...getMealPlan(), ...patch };
  saveMealPlan(next);
  return next;
}

export function todayPlanMeals() {
  return buildScaledDayPlan({ swaps: getMealPlan(), profile: getProfile() });
}

export function getReadiness(date = new Date()) {
  const all = readJson(READINESS_KEY, {});
  return all[toDateKey(date)] || { energy: 3, kneePain: 0, pelvicEase: false };
}

export function saveReadiness(entry, date = new Date()) {
  const all = readJson(READINESS_KEY, {});
  all[toDateKey(date)] = entry;
  writeJson(READINESS_KEY, all);
  return entry;
}

export function getHistory() {
  return loadHistory();
}

export function addHistory(entry) {
  const history = getHistory();
  history.push(entry);
  saveHistory(history);
  return history;
}

export function getActiveSession() {
  return loadSession();
}

export function setActiveSession(session) {
  if (!session) {
    saveSession(null);
    return null;
  }
  saveSession(session);
  return session;
}

export function getFoodLog() {
  return loadFoodLog();
}

export function logFood(entry) {
  const log = getFoodLog();
  const already = log.some((item) => item.date === entry.date && item.mealId && item.mealId === entry.mealId);
  if (already) {
    return log;
  }
  log.push(entry);
  saveFoodLog(log);
  return log;
}

export function unlogMeal(date, mealId) {
  const next = getFoodLog().filter((item) => !(item.date === date && item.mealId === mealId));
  saveFoodLog(next);
  return next;
}

export function foodForDate(date = new Date()) {
  const key = toDateKey(date);
  return getFoodLog().filter((item) => item.date === key);
}

export function streakFromHistory(history = getHistory()) {
  const days = new Set(history.map((item) => item.date));
  let streak = 0;
  const cursor = new Date();
  cursor.setHours(0, 0, 0, 0);
  const today = toDateKey(cursor);
  if (!days.has(today)) {
    cursor.setDate(cursor.getDate() - 1);
  }
  while (days.has(toDateKey(cursor))) {
    streak += 1;
    cursor.setDate(cursor.getDate() - 1);
  }
  return streak;
}

export function freshProfile() {
  const profile = defaultProfile();
  profile.programStartDate = toDateKey(new Date());
  return profile;
}

export { STORAGE_KEYS };
