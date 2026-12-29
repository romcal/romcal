import { DayOfWeek } from '../constants/weekdays';
import { DatesProvider } from '../types/dates';
import { DateDef, DateDefException, DateDefExtended, LiturgicalDayTransfer } from '../types/liturgical-day';
import { BaseLiturgicalDayConfig, LiturgicalDayConfigOutput } from '../types/liturgical-day-config';
import { Vocabulary } from '../types/vocabulary';
import { addDays, daysInMonth, getUtcDate, isSameDate, isValidDate, subtractsDays } from '../utils/dates';
import { isInteger } from '../utils/numbers';

import { RomcalConfig } from './config';
import { LiturgicalDayDef } from './liturgical-day-def';

/**
 * Get the next day of week from the provided date until the next 6 days
 * @param date
 * @param dayOfWeek
 * @private
 */
const getNextDayOfWeek = (date: Date, dayOfWeek: DayOfWeek): Date =>
  addDays(date, (7 + dayOfWeek - date.getUTCDay()) % 7);

const dateLookup = <V extends Vocabulary>(
  config: LiturgicalDayConfig<V>,
  dateDef: DateDef | DateDefExtended,
  yearOffset: number
): Date | null => {
  let date: Date | null = null;
  const year = config.year + (dateDef.yearOffset ?? 0) + yearOffset;

  // DateDefMonthDate
  if (isInteger(dateDef.month) && isInteger(dateDef.date) && dateDef.month > 0 && dateDef.date > 0) {
    date = getUtcDate(year, dateDef.month, dateDef.date);

    // DateDefDateFnAddDay or DateDefDateFnSubtractDay
  } else if (typeof dateDef.dateFn === 'string') {
    if (!Object.prototype.hasOwnProperty.call(config.dates, dateDef.dateFn)) {
      throw new Error(`Unknown dateFn '${dateDef.dateFn}'`);
    }

    const args = [...(dateDef.dateArgs ?? []), year];
    // A definition names its date by string and the rite's date class answers, so
    // this is a lookup on a shape the engine deliberately does not know. Which
    // names are valid is settled by the rite that supplies both sides of it.
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const lookup = config.dates as unknown as Record<string, (...fnArgs: any[]) => Date | Date[] | null>;
    const dates = lookup[dateDef.dateFn].apply(config, args);
    const validDate = isValidDate(dates) ? dates : null;
    date = (Array.isArray(dates) ? dates.find((e) => e) : validDate) || null;

    if (date && isInteger(dateDef.addDay)) date = addDays(date, dateDef.addDay);
    if (date && isInteger(dateDef.subtractDay)) date = subtractsDays(date, dateDef.subtractDay);

    // DateDefMonthDowNthWeekInMonth
  } else if (isInteger(dateDef.month) && isInteger(dateDef.dayOfWeek) && isInteger(dateDef.nthWeekInMonth)) {
    const firstDayOf7Days = getUtcDate(year, dateDef.month, 7 * dateDef.nthWeekInMonth - 6);

    date = getNextDayOfWeek(firstDayOf7Days, dateDef.dayOfWeek);

    // DateDefMonthLastDowInMonth
  } else if (isInteger(dateDef.month) && isInteger(dateDef.lastDayOfWeekInMonth)) {
    const firstDayOfMonth = getUtcDate(year, dateDef.month, 1);
    const firstDayOfLast7DaysOfMonth = subtractsDays(
      getUtcDate(year, dateDef.month, daysInMonth(firstDayOfMonth)),
      6
    );

    date = getNextDayOfWeek(firstDayOfLast7DaysOfMonth, dateDef.lastDayOfWeekInMonth);
  }

  return date;
};

interface OccurrenceDate {
  date: Date;
  transfer?: LiturgicalDayTransfer;
  appliedException?: DateDefException;
}

const resolveDate = <V extends Vocabulary>(
  config: LiturgicalDayConfig<V>,
  def: LiturgicalDayDef<V>,
  yearOffset: number
): OccurrenceDate | null => {
  if (def.dateDef.recurring) return null;
  const date = dateLookup(config, def.dateDef, yearOffset);
  if (!date) return null;
  let updatedDate: Date | null = date;

  let applied: DateDefException | undefined;
  const setDate = (exception: DateDefException): void => {
    applied = exception;
    const dateDefExtended = exception.setDate;
    // Bare `{ addDay }` / `{ subtractDay }` offset the originally computed date.
    // A full dateDef (dateFn, month/date, …) replaces it — including when the
    // lookup returns null because the requested day does not exist (e.g.
    // Thursday of Easter week 6 when Ascension is celebrated that Thursday).
    const isBareDayOffset =
      typeof dateDefExtended.dateFn !== 'string' &&
      !isInteger(dateDefExtended.month) &&
      (isInteger(dateDefExtended.addDay) || isInteger(dateDefExtended.subtractDay));

    if (isBareDayOffset) {
      if (isInteger(dateDefExtended.addDay)) {
        updatedDate = addDays(date, dateDefExtended.addDay);
      } else if (isInteger(dateDefExtended.subtractDay)) {
        updatedDate = subtractsDays(date, dateDefExtended.subtractDay);
      }
    } else {
      updatedDate = dateLookup(config, dateDefExtended, yearOffset);
    }
  };

  // The last matching exception wins. All conditions use the original date.
  def.dateExceptions.forEach((exception) => {
    if (exception.ifIsYear !== undefined && exception.ifIsYear !== date.getUTCFullYear()) return;

    // ifIsBetween
    if (typeof exception.ifIsBetween === 'object') {
      const from = dateLookup(config, exception.ifIsBetween.from, yearOffset);
      const to = dateLookup(config, exception.ifIsBetween.to, yearOffset);
      if (from && to) {
        // From-To inclusive
        if (exception.ifIsBetween.inclusive) {
          if (date.getTime() >= from.getTime() && date.getTime() <= to.getTime()) {
            setDate(exception);
          }

          // From-To exclusive
        } else if (date.getTime() > from.getTime() && date.getTime() < to.getTime()) {
          setDate(exception);
        }
      }

      // ifIsSameAsDate
    } else if (typeof exception.ifIsSameAsDate === 'object') {
      const dateComparison = dateLookup(config, exception.ifIsSameAsDate, yearOffset);
      if (dateComparison && isSameDate(dateComparison, date)) {
        setDate(exception);
      }

      // ifIsDayOfWeek
    } else if (Number.isInteger(exception.ifIsDayOfWeek)) {
      if (date.getUTCDay() === exception.ifIsDayOfWeek) {
        setDate(exception);
      }
    } else if (exception.ifIsYear !== undefined) {
      setDate(exception);
    }
  });

  if (!updatedDate) return null;
  if (date === updatedDate || isSameDate(date, updatedDate)) return { date: updatedDate };
  const transfer = { from: date.toISOString().slice(0, 10) };
  return { date: updatedDate, transfer, appliedException: applied };
};

export class LiturgicalDayConfig<V extends Vocabulary = Vocabulary> implements BaseLiturgicalDayConfig {
  readonly config: RomcalConfig<V>;

  readonly year: number;

  readonly dates: DatesProvider;

  constructor(config: RomcalConfig<V>, year?: number) {
    this.config = config;
    this.year = year ?? this.#currentYear();
    this.dates = new config.dates(config, this.year);
  }

  #currentYear(): number {
    const now = new Date();
    const year = now.getUTCFullYear();
    if (this.config.scope === 'gregorian') return year;

    // The next liturgical year begins on the first Sunday of Advent.
    return now >= this.config.dates.firstSundayOfAdvent(year) ? year + 1 : year;
  }

  /** Resolve a single date including exceptions. Recurrences require a calendar and return null here. */
  buildDate(def: LiturgicalDayDef<V>, yearOffset = 0): Date | null {
    return resolveDate(this, def, yearOffset)?.date ?? null;
  }

  /**
   * Return the config settings as an Object.
   */
  getConfigObject(): LiturgicalDayConfigOutput {
    return {
      ...this.config.toObject(),
      year: this.year,
    };
  }
}

const defaultBuildDate = LiturgicalDayConfig.prototype.buildDate;

/** A custom buildDate can supply a date without any information about its origin. */
export const buildOccurrence = <V extends Vocabulary>(
  config: LiturgicalDayConfig<V>,
  def: LiturgicalDayDef<V>,
  yearOffset?: number
): OccurrenceDate | null => {
  if (config.buildDate === defaultBuildDate) return resolveDate(config, def, yearOffset ?? 0);

  const date = yearOffset === undefined ? config.buildDate(def) : config.buildDate(def, yearOffset);
  return date && { date };
};
