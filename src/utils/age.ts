/**
 * Compute integer age in completed years, given an ISO 8601 birth date.
 * Pure local-time arithmetic; deliberately not timezone-aware because age
 * is read from a calendar, not a clock.
 */
export function computeAge(isoBirthDate: string, on: Date = new Date()): number {
  const birth = new Date(isoBirthDate);
  if (Number.isNaN(birth.getTime())) return 0;
  let age = on.getFullYear() - birth.getFullYear();
  const m = on.getMonth() - birth.getMonth();
  if (m < 0 || (m === 0 && on.getDate() < birth.getDate())) {
    age--;
  }
  return age;
}

const LONG_DATE = new Intl.DateTimeFormat("en-GB", {
  day: "numeric",
  month: "long",
  year: "numeric",
});

/** Format an ISO date as "29 December 2003". */
export function formatLongDate(isoDate: string): string {
  const d = new Date(isoDate);
  if (Number.isNaN(d.getTime())) return isoDate;
  return LONG_DATE.format(d);
}
