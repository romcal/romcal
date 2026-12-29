import { MIN_JULIAN_EASTER_YEAR } from '@internal/calendar-dates';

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

  #startOfSeasons(year: number): Record<string, Date> {
    return (this.#startOfSeasonsDic[year] ??= this.#liturgicalDayConfig.dates.startOfSeasons(year));
  }

  /**
   * Build calendar metadata when no base day is available, including standalone lookups.
   * @param def
   * @param date
   * @param onTransfer The day was moved onto `date`: its declared coordinates no longer apply.
   */
  #buildCalendarMetadata(def: LiturgicalDayDef<V>, date: Date, onTransfer = false): RomcalCalendarMetadata<V> {
    const seasonRules = this.#config.rubrics.seasons;
    let currentYear = this.#liturgicalDayConfig.year;

    if (
      this.#config.scope === 'gregorian' &&
      this.#liturgicalDayConfig.dates.firstSundayOfAdvent(this.#liturgicalDayConfig.year).getTime() <= date.getTime()
    ) {
      currentYear += 1;
    }

    const startOfSeasonsDic = this.#startOfSeasons(currentYear);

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
      declaredDayOfSeason: onTransfer ? undefined : def.calendarMetadata.dayOfSeason,
      declaredWeekOfSeason: onTransfer ? undefined : def.calendarMetadata.weekOfSeason,
      endOfSeason,
      seasons: def.seasons,
      startOfSeason,
    });

    return {
      weekOfSeason,
      dayOfSeason,
      dayOfWeek: onTransfer ? date.getUTCDay() : def.calendarMetadata.dayOfWeek ?? date.getUTCDay(),
      nthDayOfWeekInMonth: Math.ceil(date.getUTCDate() / 7),
      startOfSeason: startOfSeason ? startOfSeason.toISOString().substr(0, 10) : '',
      endOfSeason: endOfSeason ? endOfSeason.toISOString().substr(0, 10) : '',
      startOfLiturgicalYear: boundary(startOfSeasonsDic, seasonRules.firstSeason).toISOString().substr(0, 10),
      endOfLiturgicalYear: boundary(endOfSeasonsDic, seasonRules.lastSeason).toISOString().substr(0, 10),
      seasons: def.seasons,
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
      // The same ID can occur on several dates in a liturgical year.
      baseData = builtData.byIds[builtData.datesIndex[dateStr][0]].find((d) => d.date === dateStr) ?? null;
    }

    const calendar: RomcalCalendarMetadata<V> =
      baseData?.calendar ?? this.#buildCalendarMetadata(def, date, onTransfer);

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
  #buildDatesData(
    exceptions: Map<LiturgicalDay<V>, DateDefException>,
    lookup?: LiturgicalDayDef<V>
  ): LiturgicalBuiltData<V> {
    const builtData: LiturgicalBuiltData<V> = {
      byIds: {} as ByIds<V>,
      datesIndex: {} as DatesIndex,
    };

    const recurring: LiturgicalDayDef<V>[] = [];
    Object.values(this.#config.liturgicalDayDef).forEach((def) => {
      const isFromProperOfTime = this.#fromProperOfTime(def);
      // A standalone lookup only needs the Proper of Time and the requested definition.
      if (lookup && !isFromProperOfTime && def !== lookup) return;
      if (def.dateDef.recurring) {
        recurring.push(def);
        return;
      }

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

    const dates = Object.keys(builtData.datesIndex).sort();
    builtData.datesIndex = Object.fromEntries(dates.map((date) => [date, builtData.datesIndex[date]]));

    // The Proper of Time already spans the requested year, including discontinuous
    // seasons. Add recurring candidates after annual ones, before applying the rubrics.
    for (const def of recurring) {
      const rule = def.dateDef;
      const seasons = this.#startOfSeasons(this.#liturgicalDayConfig.year);
      if (!rule.season || !Object.prototype.hasOwnProperty.call(seasons, rule.season)) {
        throw new Error(`Unknown season '${rule.season}' for '${def.id}'.`);
      }

      for (const dateStr of dates) {
        const date = getUtcDateFromString(dateStr);
        if (date.getUTCDay() !== rule.dayOfWeek) continue;

        const ids = builtData.datesIndex[dateStr];
        const base = builtData.byIds[ids[0]].find((d) => d.date === dateStr);
        if (!base?.seasons.includes(rule.season)) continue;

        const day = this.#liturgicalDay(def, date, builtData);
        (builtData.byIds[def.id] ??= []).push(day);
        ids.push(def.id);
        if (lookup) break;
      }
    }

    return builtData;
  }

  #firstOccurrence(def: LiturgicalDayDef<V>): ReturnType<typeof buildOccurrence> {
    const config = this.#liturgicalDayConfig;
    if (this.#config.scope === 'gregorian' || this.#fromProperOfTime(def)) return buildOccurrence(config, def);

    const { year } = config;
    const start = this.#config.dates.firstSundayOfAdvent(year - 1);
    const end = this.#config.dates.firstSundayOfAdvent(year);

    // Keep the civil lookup if Date.UTC remaps a year or the previous Julian Easter is out of range.
    if (
      start.getUTCFullYear() !== year - 1 ||
      end.getUTCFullYear() !== year ||
      (this.#config.easterCalculationType === 'julian' && year - 1 < MIN_JULIAN_EASTER_YEAR)
    ) {
      return buildOccurrence(config, def);
    }

    // A sanctoral date can occur twice or not at all in a liturgical year. Compare dates after exceptions.
    let first: ReturnType<typeof buildOccurrence> = null;
    for (const occurrence of [buildOccurrence(config, def, -1), buildOccurrence(config, def)]) {
      if (!occurrence || !isValidDate(occurrence.date)) continue;
      const { date } = occurrence;
      if (date >= start && date < end && (!first || date < first.date)) first = occurrence;
    }
    return first;
  }

  /**
   * Look up a celebration without applying precedence. Some metadata may be incomplete.
   * For a recurring definition, return the first matching occurrence in the requested scope.
   * Return `undefined` for an unknown ID and `null` if no date matches.
   */
  getOneLiturgicalDay(id: Id): LiturgicalDay<V> | null | undefined {
    // Return undefined if not found
    if (!Object.prototype.hasOwnProperty.call(this.#config.liturgicalDayDef, id)) {
      return undefined;
    }

    const def = this.#config.liturgicalDayDef[id];

    if (def.dateDef.recurring) return this.#buildDatesData(new Map(), def).byIds[id]?.[0] ?? null;

    // Compute the date of the LiturgicalDayDef
    const occurrence = this.#firstOccurrence(def);
    if (!occurrence || !isValidDate(occurrence.date)) return null;
    const { date, transfer } = occurrence;

    // Try to compute the calendar metadata with the data we have (without the whole year background)
    const calendar = this.#buildCalendarMetadata(def, date);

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
      // Recurring celebrations and some annual dates can occur more than once in a liturgical year.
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
