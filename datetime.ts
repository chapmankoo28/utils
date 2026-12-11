type DateTimeParts = {
  year: string;
  month: string;
  day: string;
  dayPeriod: string;
  hour: string;
  minute: string;
  second: string;
  timeZone: string;
};

const relativeTimeFormatter = new Intl.RelativeTimeFormat('en', { numeric: 'auto' });

/**
 * Checks whether a value is a real point in time.
 *
 * @param date Date or timestamp in milliseconds.
 * @returns `true` when the value is valid.
 */
export function isValidDate(date: Date | number) {
  return !Number.isNaN(date instanceof Date ? date.getTime() : date);
}

/**
 * Splits a date into zh-HK parts in UTC+8.
 *
 * @param date Date to split.
 * @returns Parts keyed by `Intl.DateTimeFormatPart` type.
 */
export function formatDateToParts(date: Date, hour12 = false): DateTimeParts {
  if (!isValidDate(date)) {
    return {
      year: '',
      month: '',
      day: '',
      dayPeriod: '',
      hour: '',
      minute: '',
      second: '',
      timeZone: '',
    };
  }
  const formatter = new Intl.DateTimeFormat('zh-HK', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    dayPeriod: 'short',
    hourCycle: hour12 ? 'h12' : 'h23',
    hour: 'numeric',
    minute: '2-digit',
    second: '2-digit',
    timeZone: '+08:00',
  });
  return Object.fromEntries(
    formatter.formatToParts(date).map(({ type, value }) => [type, value]),
  ) as DateTimeParts;
}

/**
 * Formats the date as `YYYY-MM-DD`.
 *
 * @param date Date to format.
 *
 * @example
 * formatDate(new Date("2026-10-19T15:04:05+08:00")); // "2026-10-19"
 */
export function formatDate(date: Date) {
  if (!isValidDate(date)) {
    return '-';
  }
  const { year, month, day } = formatDateToParts(date);
  return `${year}-${month}-${day}`;
}

/**
 * Formats the time.
 *
 * @param date Date to format.
 * @param hour12 Use a 12-hour clock with the day period. Defaults to false.
 *
 * @example
 * formatTime(new Date("2026-10-19T15:04:05+08:00"));       // "15:04"
 * formatTime(new Date("2026-10-19T15:04:05+08:00"), true); // "下午 3:04"
 */
export function formatTime(date: Date, hour12 = false, includeSeconds = false) {
  if (!isValidDate(date)) {
    return '-';
  }
  const { hour, minute, second, dayPeriod } = formatDateToParts(date, hour12);
  const time = includeSeconds ? `${hour}:${minute}:${second}` : `${hour}:${minute}`;
  if (hour12) {
    return `${dayPeriod} ${time}`;
  }
  return time;
}

/**
 * Formats the timestamp.
 *
 * @param date Date to format.
 *
 * @example
 * formatTime(new Date("2026-10-19T15:04:05+08:00"));       // "2026-10-19 15:04:05"
 */
export function formatTimestamp(date: Date) {
  if (!isValidDate(date)) {
    return '-';
  }
  return `${formatDate(date)} ${formatTime(date, false, true)}`;
}

/**
 * Formats the gap between two moments as English relative text.
 *
 * @param timestamp Moment to describe, as a Date or a timestamp in milliseconds.
 * @param referenceDate Moment to compare against. Defaults to now.
 * @returns Relative text such as "2 hours ago", or `-` when either date is invalid.
 *
 * @example
 * formatRelativeTimestamp(Date.now() - 7_200_000); // "2 hours ago"
 */
export function formatRelativeTimestamp(timestamp: Date | number, referenceDate = new Date()) {
  if (!isValidDate(timestamp) || !isValidDate(referenceDate)) {
    return '-';
  }
  const targetTimeMs = timestamp instanceof Date ? timestamp.getTime() : timestamp;
  const referenceTimeMs = referenceDate.getTime();
  const seconds = (targetTimeMs - referenceTimeMs) / 1_000;
  const magnitude = Math.abs(seconds);

  if (magnitude >= 86_400) {
    return relativeTimeFormatter.format(Math.trunc(seconds / 86_400), 'day');
  }
  if (magnitude >= 3_600) {
    return relativeTimeFormatter.format(Math.trunc(seconds / 3_600), 'hour');
  }
  if (magnitude >= 60) {
    return relativeTimeFormatter.format(Math.trunc(seconds / 60), 'minute');
  }

  return relativeTimeFormatter.format(Math.trunc(seconds), 'second');
}
