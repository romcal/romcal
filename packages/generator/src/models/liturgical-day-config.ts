import { DayOfWeek } from '../constants/weekdays';
import { DatesProvider } from '../types/dates';
import { DateDef, DateDefExtended, LiturgicalDayTransfer } from '../types/liturgical-day';
import { BaseLiturgicalDayConfig, LiturgicalDayConfigOutput } from '../types/liturgical-day-config';
import { Vocabulary } from '../types/vocabulary';
import { addDays, daysInMonth, getUtcDate, isSameDate, isValidDate, subtractsDays } from '../utils/dates';
import { isInteger } from '../utils/numbers';

import { RomcalConfig } from './config';
import { LiturgicalDayDef } from './liturgical-day-def';

export class LiturgicalDayConfig<V extends Vocabulary = Vocabulary> implements BaseLiturgicalDayConfig {
  readonly config: RomcalConfig<V>;

  readonly year: number;

  readonly dates: DatesProvider;

  /**
   * Constructs a new [[Config]] object.
   * @param config
   * @param year
   */
  constructor(config: RomcalConfig<V>, year?: number) {
    this.config = config;

    const currentYear = new Date().getUTCFullYear();
    // Before the first Sunday of Advent, the current year is the liturgical year.
    // After it, the next Gregorian year represents the main part of this liturgical year.
    const nextAdvent = config.dates.firstSundayOfAdvent(currentYear + 1);
    const currentLiturgicalYear = new Date().getTime() < nextAdvent.getTime() ? currentYear : currentYear + 1;

    // When year is undefined, determine the current Gregorian or liturgical year.
    this.year = year ?? (config.scope === 'gregorian' ? currentYear : currentLiturgicalYear);

    // The rite's own dates, for the year settled on above.
    this.dates = new config.dates(config, this.year);
  }

  /**
   * Get the next day of week from the provided date until the next 6 days
   * @param date
   * @param dayOfWeek
   * @private
   */
  static #getNextDayOfWeek(date: Date, dayOfWeek: DayOfWeek): Date {
    return addDays(date, (7 + dayOfWeek - date.getUTCDay()) % 7);
  }

  /**
   * Lookup the date of a LiturgicalDayDef object, from a defined year scope
   * @param dateDef
   * @param yearOffset - Offset from the calendar year.
   */
  #dateLookup(dateDef: DateDef | DateDefExtended, yearOffset: number): Date | null {
    let date: Date | null = null;
    const year = this.year + (dateDef.yearOffset ?? 0) + yearOffset;

    // DateDefMonthDate
    if (isInteger(dateDef.month) && isInteger(dateDef.date) && dateDef.month > 0 && dateDef.date > 0) {
      date = getUtcDate(year, dateDef.month, dateDef.date);

      // DateDefDateFnAddDay or DateDefDateFnSubtractDay
    } else if (typeof dateDef.dateFn === 'string') {
      if (!Object.prototype.hasOwnProperty.call(this.dates, dateDef.dateFn)) {
        throw new Error(`Unknown dateFn '${dateDef.dateFn}'`);
      }

      const args = [...(dateDef.dateArgs ?? []), year];
      // A definition names its date by string and the rite's date class answers, so
      // this is a lookup on a shape the engine deliberately does not know. Which
      // names are valid is settled by the rite that supplies both sides of it.
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const lookup = this.dates as unknown as Record<string, (...fnArgs: any[]) => Date | Date[] | null>;
      const dates = lookup[dateDef.dateFn].apply(this, args);
      const validDate = isValidDate(dates) ? dates : null;
      date = (Array.isArray(dates) ? dates.find((e) => e) : validDate) || null;

      if (date && isInteger(dateDef.addDay)) date = addDays(date, dateDef.addDay);
      if (date && isInteger(dateDef.subtractDay)) date = subtractsDays(date, dateDef.subtractDay);

      // DateDefMonthDowNthWeekInMonth
    } else if (isInteger(dateDef.month) && isInteger(dateDef.dayOfWeek) && isInteger(dateDef.nthWeekInMonth)) {
      const firstDayOf7Days = getUtcDate(year, dateDef.month, 7 * dateDef.nthWeekInMonth - 6);

      date = LiturgicalDayConfig.#getNextDayOfWeek(firstDayOf7Days, dateDef.dayOfWeek);

      // DateDefMonthLastDowInMonth
    } else if (isInteger(dateDef.month) && isInteger(dateDef.lastDayOfWeekInMonth)) {
      const firstDayOfMonth = getUtcDate(year, dateDef.month, 1);
      const firstDayOfLast7DaysOfMonth = subtractsDays(
        getUtcDate(year, dateDef.month, daysInMonth(firstDayOfMonth)),
        6
      );

      date = LiturgicalDayConfig.#getNextDayOfWeek(firstDayOfLast7DaysOfMonth, dateDef.lastDayOfWeekInMonth);
    }

    return date;
  }

  /**
   * Lookup the date of a LiturgicalDayDef object (from a defined year scope)
   * and manage defined date exceptions
   * @param def
   * @param yearOffset
   * @private
   */
  buildDate(def: LiturgicalDayDef<V>, yearOffset = 0): Date | null {
    return this.buildDateWithOrigin(def, yearOffset)?.date ?? null;
  }

  /** Keep the date of this occurrence before applying any date exceptions. */
  buildDateWithOrigin(
    def: LiturgicalDayDef<V>,
    yearOffset = 0
  ): { date: Date; transfer?: LiturgicalDayTransfer } | null {
    const date = this.#dateLookup(def.dateDef, yearOffset);
    if (!date) return null;
    let updatedDate: Date | null = date;

    const setDate = (dateDefExtended: DateDefExtended): void => {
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
        } else {
          // `isBareDayOffset` holds only when `addDay` or `subtractDay` is an integer,
          // and `addDay` is not, so `subtractDay` is.
          updatedDate = subtractsDays(date, dateDefExtended.subtractDay as number);
        }
      } else {
        updatedDate = this.#dateLookup(dateDefExtended, yearOffset);
      }
    };

    def.dateExceptions.forEach((exception) => {
      // ifIsBetween
      if (typeof exception.ifIsBetween === 'object') {
        const from = this.#dateLookup(exception.ifIsBetween.from, yearOffset);
        const to = this.#dateLookup(exception.ifIsBetween.to, yearOffset);
        if (from && to) {
          // From-To inclusive
          if (exception.ifIsBetween.inclusive) {
            if (date.getTime() >= from.getTime() && date.getTime() <= to.getTime()) {
              setDate(exception.setDate);
            }

            // From-To exclusive
          } else if (date.getTime() > from.getTime() && date.getTime() < to.getTime()) {
            setDate(exception.setDate);
          }
        }

        // ifIsSameAsDate
      } else if (typeof exception.ifIsSameAsDate === 'object') {
        const dateComparison = this.#dateLookup(exception.ifIsSameAsDate, yearOffset);
        if (dateComparison && isSameDate(dateComparison, date)) {
          setDate(exception.setDate);
        }

        // ifIsDayOfWeek
      } else if (Number.isInteger(exception.ifIsDayOfWeek)) {
        if (date.getUTCDay() === exception.ifIsDayOfWeek) {
          setDate(exception.setDate);
        }
      }
    });

    if (!updatedDate) return null;
    if (date === updatedDate || isSameDate(date, updatedDate)) return { date: updatedDate };
    return { date: updatedDate, transfer: { from: date.toISOString().slice(0, 10) } };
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
