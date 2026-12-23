import { PROPER_OF_TIME_NAME } from '../constants/general-calendar-names';
import { Ranks } from '../constants/ranks';
import { BaseCalendar, ByIds, DatesIndex, LiturgicalBuiltData, LiturgicalCalendar } from '../types/calendar';
import { Id } from '../types/common';
import { DatesProvider } from '../types/dates';
import { DateDefException, LiturgicalDayTransfer, RomcalCalendarMetadata } from '../types/liturgical-day';
import { CalendarOccurrenceInput, OccurrenceTransfer } from '../types/rubrics';
import { Vocabulary } from '../types/vocabulary';
import { getUtcDateFromString, isValidDate } from '../utils/dates';
import { compareByPrecedence } from '../utils/precedences';

import { RomcalConfig } from './config';
import { LiturgicalDay } from './liturgical-day';
import { LiturgicalDayConfig, buildOccurrence } from './liturgical-day-config';
import { LiturgicalDayDef } from './liturgical-day-def';

/**
 * The boundary of the season a rite says its year opens or closes with.
 *
 * Looked up by name rather than by a fixed key, so the rite that declares the season
 * is the one that has to have supplied a date for it. Saying so here beats the
 * `undefined.toISOString()` a mismatch would otherwise produce four frames away.
 */
const boundary = (boundaries: Record<string, Date>, season: string): Date => {
  const date = boundaries[season];
  if (!date) throw new Error(`The rite declares the liturgical year to run to "${season}", which has no boundary.`);
  return date;
};

export class Calendar<V extends Vocabulary = Vocabulary> implements BaseCalendar<V> {
  readonly #config: RomcalConfig<V>;

  readonly #liturgicalDayConfig: LiturgicalDayConfig<V>;

  readonly dates: DatesProvider;

  readonly #startOfSeasonsDic: Record<number, Record<string, Date>> = {};

  readonly #endOfSeasonsDic: Record<number, Record<string, Date>> = {};

  constructor(config: RomcalConfig<V>, liturgicalDayConfig: LiturgicalDayConfig<V>) {
    this.#config = config;
    this.#liturgicalDayConfig = liturgicalDayConfig;
    this.dates = new config.dates(config, liturgicalDayConfig.year);
  }

  /**
   * Build calendar metadata
   * @param def
   * @param date
   * @param baseData
   */
  #buildCalendarMetadata(
    def: LiturgicalDayDef<V>,
    date: Date,
    baseData: LiturgicalDay<V> | null,
    onTransfer = false
  ): RomcalCalendarMetadata<V> {
    const seasonRules = this.#config.rubrics.seasons;
    let currentYear = this.#liturgicalDayConfig.year;

    if (
      this.#config.scope === 'gregorian' &&
      this.#liturgicalDayConfig.dates.firstSundayOfAdvent(this.#liturgicalDayConfig.year).getTime() <= date.getTime()
    ) {
      currentYear += 1;
    }

    const startOfSeasonsDic =
      this.#startOfSeasonsDic[currentYear] ||
      (this.#startOfSeasonsDic[currentYear] = this.#liturgicalDayConfig.dates.startOfSeasons(currentYear));

    const endOfSeasonsDic =
      this.#endOfSeasonsDic[currentYear] ||
      (this.#endOfSeasonsDic[currentYear] = this.#liturgicalDayConfig.dates.endOfSeasons(currentYear));

    const startOfSeason = def.seasons.length ? startOfSeasonsDic[def.seasons[0]] : undefined;
    const endOfSeason = def.seasons.length ? endOfSeasonsDic[def.seasons[0]] : undefined;

    // How a season is counted is the rite's business: the seasons themselves differ,
    // and so does what a week number means within them. A transfer has left the day
    // the definition was appointed to, so the declared coordinates are set aside and
    // the count is taken from where it landed.
    const { dayOfSeason, weekOfSeason } = seasonRules.numbering({
      date,
      dates: this.#liturgicalDayConfig.dates,
      declaredDayOfSeason: onTransfer
        ? undefined
        : baseData?.calendar.dayOfSeason ?? def.calendarMetadata.dayOfSeason,
      declaredWeekOfSeason: onTransfer
        ? undefined
        : baseData?.calendar.weekOfSeason ?? def.calendarMetadata.weekOfSeason,
      endOfSeason,
      seasons: baseData?.seasons ?? def.seasons,
      startOfSeason,
    });

    return {
      weekOfSeason,
      dayOfSeason,
      dayOfWeek: onTransfer
        ? date.getUTCDay()
        : baseData?.calendar.dayOfWeek ?? def.calendarMetadata.dayOfWeek ?? date.getUTCDay(),
      nthDayOfWeekInMonth: Math.ceil(date.getUTCDate() / 7),
      startOfSeason: startOfSeason ? startOfSeason.toISOString().substr(0, 10) : '',
      endOfSeason: endOfSeason ? endOfSeason.toISOString().substr(0, 10) : '',
      startOfLiturgicalYear: boundary(startOfSeasonsDic, seasonRules.firstSeason).toISOString().substr(0, 10),
      endOfLiturgicalYear: boundary(endOfSeasonsDic, seasonRules.lastSeason).toISOString().substr(0, 10),
      seasons: baseData?.seasons ?? def.seasons,
    };
  }

  /**
   * A Proper of Time definition can be extended in a particular calendar. In that case
   * `fromCalendarId` takes the particular calendar's name, so the first extended
   * calendar has to be checked as well.
   */
  #fromProperOfTime(def: LiturgicalDayDef<V>): boolean {
    return (
      def.fromCalendarId === PROPER_OF_TIME_NAME ||
      (def.fromExtendedCalendars.length > 0 && def.fromExtendedCalendars[0].fromCalendarId === PROPER_OF_TIME_NAME)
    );
  }

  /**
   * A celebration as it occurs on `date`.
   *
   * Sanctoral days take the Proper of Time day already built for that date as their
   * base, so season, periods, and weekday follow the destination. A Proper of Time
   * day keeps its own definition and has its metadata recomputed for `date`.
   */
  #liturgicalDay(
    def: LiturgicalDayDef<V>,
    date: Date,
    builtData: LiturgicalBuiltData<V>,
    transfer?: LiturgicalDayTransfer,
    onTransfer = false
  ): LiturgicalDay<V> {
    const dateStr = date.toISOString().substr(0, 10);
    const isFromProperOfTime = this.#fromProperOfTime(def);

    // The first object on a date is always from the Proper of Time, since one is
    // generated for each day of the year. A Proper of Time definition has no base.
    let baseData: LiturgicalDay<V> | null = null;
    if (!isFromProperOfTime) {
      // Two LiturgicalDay objects with the same ID can occur within the same liturgical
      // year, for example Saint Andrew Apostle (30 November 2011 and 30 November 2012)
      // in liturgical year 2012.
      baseData =
        builtData.byIds[builtData.datesIndex[dateStr][0]].find((d) => d.date === dateStr) || null;
    }

    const calendar: RomcalCalendarMetadata<V> = isFromProperOfTime
      ? this.#buildCalendarMetadata(def, date, baseData, onTransfer)
      // TODO: refactor this to avoid the non-null assertion
      // eslint-disable-next-line @typescript-eslint/no-non-null-assertion
      : baseData!.calendar;

    /**
     * For Memorial and Feast celebrations only, the weekday property is added
     * containing the LiturgicalDay object of the base weekday.
     *
     * - Memorials: their observance is integrated into the celebration of the occurring weekday
     *   in accordance with the norms set forth in the General Instruction of the Roman
     *   Missal and of the Liturgy of the Hours. (UNLY #14)
     * - Liturgy of the hours: // todo: cite precise sources from the General Instructions of the Liturgy of the hours
     *    - Memorials: the liturgy of the hour remain the one of the weekday.
     *    - Feasts: small hours are taken from the weekday.
     */
    const weekday: LiturgicalDay<V> | null =
      baseData && [Ranks.Feast, Ranks.Memorial, Ranks.OptionalMemorial].some((r) => r === def.rank) ? baseData : null;

    return new LiturgicalDay<V>(def, date, this.#liturgicalDayConfig, calendar, baseData, weekday, transfer);
  }

  /**
   * Build the LiturgicalDay data collection, with their dates
   * @private
   */
  #buildDatesData(exceptions: Map<LiturgicalDay<V>, DateDefException>): LiturgicalBuiltData<V> {
    const builtData: LiturgicalBuiltData<V> = {
      byIds: {} as ByIds<V>,
      datesIndex: {} as DatesIndex,
    };

    Object.values(this.#config.liturgicalDayDef).forEach((def) => {
      const isFromProperOfTime = this.#fromProperOfTime(def);

      // In a Liturgical Calendar scope:
      // - Because a Liturgical Year is straddling 2 Gregorian year,
      //   we need to compute the date on the 2 Gregorian years,
      //   and then determine the one to keep between both.
      // - Note: dates from the Proper of Time are already generated within a liturgical year,
      //   so in this case we don't have to check the previously gregorian year.
      const previousYearDate =
        !isFromProperOfTime && this.#config.scope === 'liturgical'
          ? buildOccurrence(this.#liturgicalDayConfig, def, -1)
          : null;

      const currentYearDate = buildOccurrence(this.#liturgicalDayConfig, def);

      [previousYearDate, currentYearDate].forEach((occurrence) => {
        if (!occurrence || !isValidDate(occurrence.date)) return;
        const { date, transfer } = occurrence;
        const dateStr = date.toISOString().slice(0, 10);

        // The Proper of Time defines the date range of the generated year.
        if (!isFromProperOfTime && !builtData.datesIndex[dateStr]) return;

        const day = this.#liturgicalDay(def, date, builtData, transfer);
        if (occurrence.appliedException) exceptions.set(day, occurrence.appliedException);
        builtData.byIds[def.id] = [...(builtData.byIds[def.id] ?? []), day];
        builtData.datesIndex[dateStr] = [...(builtData.datesIndex[dateStr] ?? []), def.id];
      });
    });

    // Order data by date
    builtData.datesIndex = Object.keys(builtData.datesIndex)
      .sort()
      .reduce(
        (obj: DatesIndex, id) => ({
          ...obj,
          [id]: builtData.datesIndex[id],
        }),
        {}
      );

    return builtData;
  }

  /**
   * Get one LiturgicalDay by its ID.
   * Return undefined if not found, or null if the LiturgicalDay do not occur in the provided year.
   * Note: this function compute only one LiturgicalDay without the liturgical whole year background,
   * so some metadata may be missing, and the precedence rules between different LiturgicalDay
   * objects are ignored.
   * @param id
   */
  getOneLiturgicalDay(id: Id): LiturgicalDay<V> | null | undefined {
    // Return undefined if not found
    if (!Object.prototype.hasOwnProperty.call(this.#config.liturgicalDayDef, id)) {
      return undefined;
    }

    const def = this.#config.liturgicalDayDef[id];

    // Compute the date of the LiturgicalDayDef
    const occurrence = buildOccurrence(this.#liturgicalDayConfig, def);
    if (!occurrence || !isValidDate(occurrence.date)) return null;
    const { date, transfer } = occurrence;

    // Try to compute the calendar metadata with the data we have (without the whole year background)
    const calendar = this.#buildCalendarMetadata(def, date, null);

    // Return the LiturgicalDay object
    return new LiturgicalDay<V>(def, date, this.#liturgicalDayConfig, calendar, null, null, transfer);
  }

  /**
   * Generate a liturgical calendar according to the precedence rules between liturgical days.
   */
  generateCalendar(): LiturgicalCalendar<V> {
    const finalData: LiturgicalCalendar<V> = {};

    // Only the initial placement carries a date exception. Rebuilt days keep the original
    // transfer date but must not apply the same exception again.
    const exceptions = new Map<LiturgicalDay<V>, DateDefException>();
    const builtData = this.#buildDatesData(exceptions);

    // Priority is position in the rite's precedence list, not a property of the value.
    const byPrecedence = compareByPrecedence<V>(this.#config.rubrics.precedences, {
      precedenceFirst: this.#config.rubrics.precedenceFirst ?? false,
      similarRankItemRanks: this.#config.rubrics.similarRankItemRanks,
    });

    const dates = Object.keys(builtData.datesIndex);

    // Transfers sent by each date. A transferred day takes part in the resolution of its destination.
    const sent: Record<string, OccurrenceTransfer<V>[]> = {};
    let placements: OccurrenceTransfer<V>[] = [];

    // A day can only be transferred as many times as there are dates: more means that the rite
    // keeps sending it back and forth.
    // A transferred day is rebuilt on each destination, so the count follows its definition.
    const transferCounts = new Map<LiturgicalDayDef<V>, number>();

    // Order the date's celebrations and incoming transfers by precedence. During a lookup,
    // exclude the transfers that the source date is reconsidering.
    const daysOf = (dateStr: string, exclude?: readonly OccurrenceTransfer<V>[]): LiturgicalDay<V>[] => {
      // The same id can occur twice in one liturgical year, once in each Gregorian year.
      const days = builtData.datesIndex[dateStr].map(
        (id) => builtData.byIds[id].find((day) => day.date === dateStr) as LiturgicalDay<V>
      );
      for (const transfer of placements) {
        if (transfer.date === dateStr && !exclude?.includes(transfer)) days.push(transfer.day);
      }

      // A previous resolution may have made a memorial optional. Reset both native and
      // transferred days before sorting them against a new arrival.
      for (const day of days) day.isOptional = day.definition.isOptional;
      return days.sort(byPrecedence);
    };

    // Resolve a date, and return the dates already resolved that received a transferred day, or that held one this
    // date sent before: they are resolved again, so that a day sent elsewhere by this resolution is not left on its
    // former destination as well.
    const resolve = (dateStr: string): string[] => {
      const previous = sent[dateStr] ?? [];
      // A date must not block its own transfers when it is resolved again. Keep the rite's
      // decision on a destination unless the winner is one of the transfers being reconsidered.
      const dayOn = (candidate: string): LiturgicalDay<V> | undefined => {
        if (!builtData.datesIndex[candidate]) return undefined;
        const resolved = finalData[candidate];
        if (resolved && !previous.some(({ day }) => day === resolved[0])) return resolved[0];
        return daysOf(candidate, previous)[0];
      };
      const input: CalendarOccurrenceInput<V> = {
        date: dateStr,
        days: daysOf(dateStr),
        dayOn,
        exceptionOf: (day) => exceptions.get(day),
      };
      const { onDate, transfers = [] } = this.#config.rubrics.resolveOccurrences(input);
      finalData[dateStr] = [...onDate];

      sent[dateStr] = transfers.filter(({ date, day }) => {
        if (date === dateStr) throw new Error(`Transfers must move to another date: "${day.id}" on ${dateStr}.`);
        const count = (transferCounts.get(day.definition) ?? 0) + 1;
        transferCounts.set(day.definition, count);
        if (count > dates.length) throw new Error(`The transfers of "${day.id}" do not settle.`);
        // A date outside the generated range is not part of this calendar.
        return builtData.datesIndex[date] !== undefined;
      }).map(({ date, day, candidateDates }) => ({
        date,
        // Only report tied dates for the first transfer. Later searches may start from an intermediate date.
        candidateDates: day.transfer ? undefined : candidateDates,
        // Rebuild onto the destination. A Proper of Time definition keeps the weekday
        // and season coordinates it was appointed to; the landing date may differ.
        day: this.#liturgicalDay(day.definition, getUtcDateFromString(date), builtData, {
          from: day.transfer?.from ?? day.date,
        }, true),
      }));

      // Most dates send nothing. Refresh the list only when a date adds or withdraws transfers.
      if (!previous.length && !sent[dateStr].length) return [];
      placements = Object.values(sent).flat();
      const destinations = new Set([...previous, ...sent[dateStr]].map(({ date }) => date));
      return [...destinations].filter((date) => finalData[date] !== undefined);
    };

    dates.forEach((dateStr) => {
      const queue = [dateStr];
      for (let i = 0; i < queue.length; i += 1) queue.push(...resolve(queue[i]));
    });

    // A later transfer can take the other candidate. Publish ties only once all transfers have settled.
    const occupied = new Set(placements.map(({ date }) => date));
    for (const { date, day, candidateDates } of placements) {
      if (!day.transfer || !candidateDates) continue;
      const [earlier, later] = candidateDates;
      if (!occupied.has(date === later ? earlier : later)) Object.assign(day.transfer, { candidateDates });
    }

    if (this.#config.outputOptions.calculateProperties) {
      const calculatedData: LiturgicalCalendar<V> = {};
      // run toJson on each liturgical day and set it on the map
      Object.keys(finalData).forEach((dateStr) => {
        calculatedData[dateStr] = finalData[dateStr].map((d) => d.toJson());
      });
      return calculatedData;
    }

    return finalData;
  }
}
