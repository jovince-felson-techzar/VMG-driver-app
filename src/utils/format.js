/** Shown for a field with no value. */
export const EMPTY_VALUE = '—';

/** "Good morning" / "Good afternoon" / "Good evening" for the current time. */
export const greeting = (date = new Date()) => {
  const hour = date.getHours();
  if (hour < 12) {
    return 'Good morning';
  }
  return hour < 18 ? 'Good afternoon' : 'Good evening';
};

/** Value or "—" when empty. */
export const orEmpty = value =>
  value === undefined || value === null || value === '' ? EMPTY_VALUE : String(value);

/** "SHAH ALAM" / "BOX_TRUCK" → "Shah Alam" / "Box Truck" */
export const titleCase = (value = '') =>
  value.toLowerCase().replace(/(^|[\s_])\w/g, match => match.toUpperCase()).replace(/_/g, ' ');

/** "9:00 AM" (device time zone) */
export const formatTime = value => {
  const date = new Date(value);
  const hours = date.getHours();
  return `${hours % 12 || 12}:${String(date.getMinutes()).padStart(2, '0')} ${hours < 12 ? 'AM' : 'PM'}`;
};

const WEEKDAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

/** "Mon 8 Dec, 9:00 AM" (device time zone); null when there is no date. */
export const formatWeekdayDateTime = value => {
  if (!value) {
    return null;
  }
  const date = new Date(value);
  return `${WEEKDAYS[date.getDay()]} ${date.getDate()} ${MONTHS[date.getMonth()]}, ${formatTime(date)}`;
};

/** Minutes → "2 h 15 m" / "45 m". */
export const formatDuration = minutes => {
  const hours = Math.floor(minutes / 60);
  const rest = minutes % 60;
  return hours ? `${hours} h ${rest} m` : `${rest} m`;
};

/** 1, "worker" → "1 worker"; 2 → "2 workers". */
export const plural = (count, word) => `${count} ${word}${count === 1 ? '' : 's'}`;

/** True when `value` falls in the current calendar month (device time zone). */
export const isThisMonth = (value, now = new Date()) => {
  const date = new Date(value);
  return date.getFullYear() === now.getFullYear() && date.getMonth() === now.getMonth();
};
