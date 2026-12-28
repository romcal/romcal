import { Color } from '../constants/colors';
import { CommonDefinition } from '../constants/commons';
import { PROPER_OF_TIME_NAME } from '../constants/general-calendar-names';
import { Precedences } from '../constants/precedences';
import { Ranks } from '../constants/ranks';
import { Id } from '../types/common';
import {
  BaseLiturgicalDay,
  DateDef,
  DateDefException,
  FromCalendarId,
  FullDateDefinition,
  LiturgicalDayTransfer,
  LiturgyDayDiff,
  RomcalCalendarMetadata,
  RomcalTitles,
  i18nDef,
} from '../types/liturgical-day';
import { LiturgicalDayConfigOutput } from '../types/liturgical-day-config';
import { MartyrologyItem } from '../types/martyrology';
import { Vocabulary } from '../types/vocabulary';
import { getUtcDateFromString } from '../utils/dates';

import { CyclesMetadata } from './cycles-metadata';
import { LiturgicalDayConfig } from './liturgical-day-config';
import { LiturgicalDayDef } from './liturgical-day-def';

const COMPUTED_FIELDS = ['name', 'colorNames', 'seasonNames', 'definition', 'config'];

let configOf: <V extends Vocabulary>(day: LiturgicalDay<V>) => LiturgicalDayConfig<V> | undefined;

export class LiturgicalDay<V extends Vocabulary = Vocabulary> implements BaseLiturgicalDay<V> {
  readonly #liturgicalDayDef: LiturgicalDayDef<V>;

  readonly #liturgicalDayConfig: LiturgicalDayConfig<V>;

  readonly id: Id;

  readonly date: string;

  declare readonly transfer?: LiturgicalDayTransfer;

  readonly dateDef: DateDef;

  readonly dateExceptions: DateDefException[];

  readonly alternativeTransferDateDefs: FullDateDefinition[];

  readonly precedence: V['precedence'];

  readonly rank: V['rank'];

  readonly allowSimilarRankItems: boolean;

  declare readonly memorialCoincidence?: BaseLiturgicalDay<V>['memorialCoincidence'];

  readonly isHolyDayOfObligation: boolean;

  isOptional: boolean;

  readonly i18nDef: i18nDef;

  readonly seasons: V['season'][];

  readonly periods: V['period'][];

  readonly colors: Color[];

  readonly commonsDef: CommonDefinition[];

  readonly martyrology: MartyrologyItem[];

  readonly titles: RomcalTitles;

  readonly calendar: RomcalCalendarMetadata<V>;

  readonly cycles: CyclesMetadata<V>;

  readonly fromCalendarId: FromCalendarId;

  readonly fromExtendedCalendars: LiturgyDayDiff<V>[];

  weekday?: LiturgicalDay<V>;

  // The internal copy helper needs the same locale and year, without exposing the config on the public class.
  static {
    configOf = <T extends Vocabulary>(day: LiturgicalDay<T>): LiturgicalDayConfig<T> | undefined =>
      #liturgicalDayConfig in day ? day.#liturgicalDayConfig : undefined;
  }

  public get name(): string {
    return this.#liturgicalDayDef.name;
  }

  public get rankName(): string {
    if (this.rank === this.#liturgicalDayDef.rank) return this.#liturgicalDayDef.rankName;
    return this.#liturgicalDayConfig.config.i18next.t(`ranks:${this.rank.toLowerCase()}`);
  }

  #colorNames?: string[];

  public get colorNames(): string[] {
    if (this.#colorNames !== undefined) return this.#colorNames;
    return (this.#colorNames = this.#liturgicalDayConfig.config.getLiturgicalColorNames(this.colors));
  }

  #seasonNames?: string[];

  public get seasonNames(): string[] {
    if (this.#seasonNames !== undefined) return this.#seasonNames;
    return (this.#seasonNames = this.#liturgicalDayConfig.config.getSeasonNames(this.seasons));
  }

  /**
   * Get the calendar configuration within this liturgical day is computed
   */
  public get config(): LiturgicalDayConfigOutput {
    return this.#liturgicalDayConfig.getConfigObject();
  }

  /**
   * Get the liturgical day definition
   */
  public get definition(): LiturgicalDayDef<V> {
    return this.#liturgicalDayDef;
  }

  constructor(
    def: LiturgicalDayDef<V>,
    date: Date,
    liturgicalDayConfig: LiturgicalDayConfig<V>,
    calendar: RomcalCalendarMetadata<V>,
    baseData: LiturgicalDay<V> | null,
    weekday: LiturgicalDay<V> | null,
    transfer?: LiturgicalDayTransfer
  ) {
    this.#liturgicalDayDef = def;
    this.#liturgicalDayConfig = liturgicalDayConfig;
    this.id = def.id;
    this.date = date.toISOString().substring(0, 10);
    if (transfer && transfer.from !== this.date) this.transfer = transfer;
    this.dateDef = def.dateDef;
    this.dateExceptions = def.dateExceptions;
    this.alternativeTransferDateDefs = def.alternativeTransferDateDefs;
    this.precedence = def.precedence;
    this.rank = def.rank;
    this.allowSimilarRankItems = def.allowSimilarRankItems;
    if (def.memorialCoincidence) this.memorialCoincidence = def.memorialCoincidence;
    this.commonsDef = def.commonsDef;
    this.isHolyDayOfObligation = calendar.dayOfWeek === 0 ? true : def.isHolyDayOfObligation;
    this.isOptional = def.isOptional;
    this.i18nDef = def.i18nDef;
    this.seasons = baseData?.seasons ?? def.seasons;

    // Copy so a date-derived period is not written back onto the definition.
    // A transfer rebuilds the day and would otherwise prepend that period again.
    this.periods = [...(baseData?.periods ?? def.periods)];

    // Some periods cannot be read off the definition, only off where the date landed
    // in the year being generated. Which those are is the rite's business.
    const { periodsOf } = liturgicalDayConfig.config.rubrics;
    if (def.fromCalendarId === PROPER_OF_TIME_NAME && periodsOf) {
      this.periods.unshift(
        ...periodsOf({
          date,
          dates: liturgicalDayConfig.dates,
          id: this.id,
          seasons: this.seasons,
        })
      );
    }

    /**
     * UNLY #16. Privileged weekdays takes precedences over memorials.
     * In this situation, we still can refer to the memorial, but the celebrated
     * mass must be the mass of the weekday, not the memorial.
     * In romcal, the liturgical colors are thus not indicated.
     *
     * UNLY #16 a.
     * Ash Wednesday and the weekdays of Holy Week, from Monday up to and including
     * Thursday, take precedence over all other celebrations.
     *
     * UNLY #16 b.
     * The weekdays of Advent from 17 December up to and including 24 December
     * and all the weekdays of Lent have precedence over Obligatory Memorials.
     */
    this.colors =
      weekday?.precedence === Precedences.PrivilegedWeekday_9 &&
      ([Ranks.Memorial, Ranks.OptionalMemorial] as string[]).includes(this.rank)
        ? []
        : def.colors;

    this.martyrology = def.martyrology;
    this.titles = def.titles;
    this.calendar = baseData?.calendar ?? calendar;
    this.cycles = new CyclesMetadata<V>(date, calendar, def.cycles.properCycle, liturgicalDayConfig.config);
    this.fromCalendarId = def.fromCalendarId;
    this.fromExtendedCalendars = def.fromExtendedCalendars;

    // For Memorial and Feast celebrations only, the weekday property is added
    // containing the LiturgicalDay object of the base weekday.
    // Otherwise, this object is removed.
    if (weekday) {
      this.weekday = weekday;
    } else {
      delete this.weekday;
    }
  }

  toJson(): LiturgicalDay<V> {
    const temp: LiturgicalDay<V> = {
      ...this,
      rankName: this.rankName,
    };
    // add computed fields to the object
    COMPUTED_FIELDS.forEach((field: string) => {
      (temp as unknown as Record<string, unknown>)[field] = (
        this.#liturgicalDayDef as unknown as Record<string, unknown>
      )[field];
    });
    return temp satisfies LiturgicalDay<V>;
  }
}

/** Make one occurrence optional without changing its definition or the original day. */
export function asOptionalOccurrence<V extends Vocabulary>(
  day: LiturgicalDay<V>,
  rank: V['rank'] = day.rank,
  precedence: V['precedence'] = day.precedence
): LiturgicalDay<V> {
  const config = configOf(day);
  if (!config) {
    // Standalone callers may pass plain JSON. It has no translator to localize the new rank.
    const rankName = day.rank === rank ? day.rankName : rank;
    return Object.assign({}, day, { rank, precedence, rankName, isOptional: true });
  }
  const copy = new LiturgicalDay(
    day.definition,
    getUtcDateFromString(day.date),
    config,
    day.calendar,
    day,
    day.weekday ?? null,
    day.transfer
  );
  return Object.assign(copy, day, { rank, precedence, isOptional: true });
}
