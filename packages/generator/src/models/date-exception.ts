import type { Id } from '../types/common';
import type { DateDefException, DateDefExtended } from '../types/liturgical-day';
import { isInteger } from '../utils/numbers';

function isWeekday(value: unknown): boolean {
  return isInteger(value) && value >= 0 && value <= 6;
}

function hasDateShape(date: DateDefExtended): boolean {
  if (!date || typeof date !== 'object') return false;
  if (typeof date.dateFn === 'string') return date.dateFn.length > 0;
  if (!isInteger(date.month) || date.month < 1 || date.month > 12) return false;
  return (
    (isInteger(date.date) && date.date > 0) ||
    isWeekday(date.lastDayOfWeekInMonth) ||
    (isWeekday(date.dayOfWeek) && isInteger(date.nthWeekInMonth))
  );
}

// A malformed condition in a calendar bundle could otherwise match on the year alone.
export function validateYearException(rule: DateDefException, id: Id): void {
  const { ifIsYear, ifIsDayOfWeek, ifIsBetween, ifIsSameAsDate, setDate } = rule;
  if (ifIsYear === undefined) return;
  if (!isInteger(ifIsYear) || ifIsYear < 0 || ifIsYear > 9999) {
    throw new Error(`Invalid ifIsYear for '${id}'. Expected an integer from 0 to 9999.`);
  }

  const conditions = Object.entries(rule).filter(
    ([key, value]) => value !== undefined && key !== 'ifIsYear' && key !== 'setDate'
  );
  const isDayOffset =
    setDate?.month === undefined &&
    setDate?.dateFn === undefined &&
    (isInteger(setDate?.addDay) || isInteger(setDate?.subtractDay));

  if ((isDayOffset || hasDateShape(setDate)) && conditions.length <= 1) {
    if (!conditions.length) return;
    if (isWeekday(ifIsDayOfWeek)) return;
    if (ifIsSameAsDate && hasDateShape(ifIsSameAsDate)) return;
    if (
      ifIsBetween &&
      hasDateShape(ifIsBetween.from) &&
      hasDateShape(ifIsBetween.to) &&
      typeof ifIsBetween.inclusive === 'boolean'
    ) return;
  }
  throw new Error(`Invalid year-specific date exception for '${id}'.`);
}
