/**
 * Date helpers for CoreBloom program days, week index, and 7-day split rotation.
 */

const DATE_KEY_RE = /^\d{4}-\d{2}-\d{2}$/;

export function pad2(n) {
  return String(n).padStart(2, '0');
}

export function toDateKey(input) {
  if (input == null || input === '') {
    return toDateKey(new Date());
  }
  if (typeof input === 'string' && DATE_KEY_RE.test(input)) {
    return input;
  }
  const d = input instanceof Date ? input : new Date(input);
  if (Number.isNaN(d.getTime())) {
    throw new Error('Invalid date');
  }
  return `${d.getFullYear()}-${pad2(d.getMonth() + 1)}-${pad2(d.getDate())}`;
}

export function parseDateKey(key) {
  const dateKey = toDateKey(key);
  const [year, month, day] = dateKey.split('-').map(Number);
  return new Date(year, month - 1, day);
}

export function addDays(input, days) {
  const d = parseDateKey(input);
  d.setDate(d.getDate() + Number(days || 0));
  return toDateKey(d);
}

export function daysBetween(start, end) {
  const a = parseDateKey(start);
  const b = parseDateKey(end);
  const ms = b.getTime() - a.getTime();
  return Math.round(ms / 86400000);
}

export function weekdayIndex(input) {
  return parseDateKey(input).getDay();
}

export function weeksSince(startDate, date) {
  const days = daysBetween(startDate, date);
  if (days < 0) {
    return 0;
  }
  return Math.floor(days / 7);
}

export function splitIndexForDate(date, programStartDate) {
  const start = programStartDate || date;
  const days = daysBetween(start, date);
  return ((days % 7) + 7) % 7;
}

export function consecutiveDateKeys(start, count) {
  const keys = [];
  for (let i = 0; i < count; i += 1) {
    keys.push(addDays(start, i));
  }
  return keys;
}
