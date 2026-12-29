import { Color, Colors } from '../constants/colors';
import { CommonDefinition } from '../constants/commons';
import { ProperCycles } from '../constants/cycles';
import { GENERAL_ROMAN_ID, GENERAL_ROMAN_NAME } from '../constants/general-calendar-names';
import { isMartyr } from '../constants/martyrology-metadata';
import { Precedence, Precedences } from '../constants/precedences';
import { Rank } from '../constants/ranks';
import { Id } from '../types/common';
import { PartialCyclesDef } from '../types/cycles-metadata';
import {
  BaseLiturgicalDayDef,
  CalendarMetadata,
  DateDefException,
  FromCalendarId,
  FullDateDefinition,
  LiturgicalDayBundleInput,
  LiturgicalDayInput,
  LiturgicalDayProperOfTimeInput,
  LiturgyDayDiff,
  PlacementDateDef,
  RecurringDateDef,
  MartyrologyItemRedefined,
  RomcalTitles,
  TitlesDef,
  i18nDef,
  isLiturgicalDayProperOfTimeInput,
} from '../types/liturgical-day';
import { MartyrologyItem } from '../types/martyrology';
import { Vocabulary } from '../types/vocabulary';
import { safeWrapArray } from '../utils/arrays';
import { isFromProperOfTime } from '../utils/proper-of-time';

import { getRite } from './active-rite';
import { RomcalConfig } from './config';
import { validateYearException } from './date-exception';

// Calendar bundles can also come from untyped JavaScript or JSON.
const isValidRecurrence = (rule: RecurringDateDef): boolean => {
  if (rule.recurring !== 'weekly' || typeof rule.season !== 'string' || !rule.season) return false;
  if (!Number.isInteger(rule.dayOfWeek) || rule.dayOfWeek < 0 || rule.dayOfWeek > 6) return false;
  return Object.keys(rule).every((key) => ['recurring', 'dayOfWeek', 'season'].includes(key));
};

// Date definitions have scalar fields and an optional array of numeric arguments.
const dateKey = (date: PlacementDateDef): string => {
  const normalized = 'recurring' in date ? date : { ...date, yearOffset: date.yearOffset ?? 0 };
  return JSON.stringify(normalized, Object.keys(normalized).sort());
};

export class LiturgicalDayDef<V extends Vocabulary = Vocabulary> implements BaseLiturgicalDayDef<V> {
  readonly #config: RomcalConfig<V>;

  readonly id: Id;

  readonly dateDef: PlacementDateDef<V>;

  readonly dateExceptions: DateDefException[];

  readonly alternativeTransferDateDefs: FullDateDefinition[] = [];

  readonly precedence: V['precedence'];

  readonly rank: V['rank'];

  readonly commonsDef: CommonDefinition[];

  readonly isHolyDayOfObligation: boolean;

  readonly allowSimilarRankItems: boolean;

  declare readonly memorialCoincidence?: BaseLiturgicalDayDef<V>['memorialCoincidence'];

  readonly isOptional: boolean;

  readonly i18nDef: i18nDef;

  readonly seasons: V['season'][];

  readonly periods: V['period'][];

  readonly calendarMetadata: CalendarMetadata;

  readonly colors: Color[];

  readonly martyrology: MartyrologyItem[];

  readonly titles: RomcalTitles;

  readonly cycles: PartialCyclesDef;

  readonly fromCalendarId: FromCalendarId;

  readonly fromExtendedCalendars: LiturgyDayDiff<V>[];

  readonly input: LiturgicalDayBundleInput[];

  #name?: string;

  public get name(): string {
    if (this.#name !== undefined) return this.#name;
    // i18nDef from the proper of time already contains the ID
    // i18nDef from general or particular calendars
    this.#name = this.#config.i18next.t(this.i18nDef[0], this.i18nDef[1] as Record<string, string>);

    return this.#name;
  }

  #rankName?: string;

  public get rankName(): string {
    if (this.#rankName !== undefined) return this.#rankName;
    const id = `ranks:${(this.rank ?? '').toLowerCase()}`;
    return (this.#rankName = this.#config.i18next.t(id) ?? id);
  }

  #seasonNames?: string[];

  public get seasonNames(): string[] {
    if (this.#seasonNames !== undefined) return this.#seasonNames;
    return (this.#seasonNames = this.#config.getSeasonNames(this.seasons));
  }

  #colorNames?: string[];

  public get colorNames(): string[] {
    if (this.#colorNames !== undefined) return this.#colorNames;
    return (this.#colorNames = this.#config.getLiturgicalColorNames(this.colors));
  }

  constructor(
    id: Id,
    input: LiturgicalDayProperOfTimeInput | LiturgicalDayInput | LiturgicalDayBundleInput,
    fromCalendarId: FromCalendarId,
    config: RomcalConfig<V>
  ) {
    // TODO: should config track changes on config, or is it intended to be an initial state?
    this.#config = config;

    this.id = id;

    const previousDef: LiturgicalDayDef<V> | undefined = Object.prototype.hasOwnProperty.call(
      config.liturgicalDayDef,
      id
    )
      ? config.liturgicalDayDef[id]
      : undefined;

    if (input.dateDef) {
      const sameTemporalDate =
        previousDef && isFromProperOfTime(previousDef) && dateKey(input.dateDef) === dateKey(previousDef.dateDef);
      this.dateDef = sameTemporalDate ? previousDef.dateDef : input.dateDef;
    } else if (previousDef?.dateDef) {
      this.dateDef = previousDef.dateDef;
    } else {
      throw new Error(`In the '${fromCalendarId}' calendar, the property 'dateDef' for '${id}' must be defined.`);
    }

    this.dateExceptions = safeWrapArray(input.dateExceptions) ?? previousDef?.dateExceptions ?? [];
    this.dateExceptions.forEach((rule) => validateYearException(rule, id));

    // `concat` always returns an array, so no fallback is needed after it.
    this.alternativeTransferDateDefs = isLiturgicalDayProperOfTimeInput(input)
      ? []
      : ([] as FullDateDefinition[]).concat(input.alternativeTransferDateDefs || []);

    if (input.precedence) {
      this.precedence = input.precedence;
    } else if (previousDef?.precedence) {
      this.precedence = previousDef.precedence;
    } else {
      throw new Error(`In the '${fromCalendarId}' calendar, the property 'precedence' for '${id}' must be defined.`);
    }

    if (this.precedence === Precedences.OptionalMemorial_12 && this.#config.elevatedMemorialIds.includes(this.id)) {
      this.precedence =
        fromCalendarId === GENERAL_ROMAN_ID ? Precedences.GeneralMemorial_10 : Precedences.ProperMemorial_11b;
    }

    this.rank = this.#config.rubrics.rankOf(this.precedence, id);

    const rule = this.dateDef;
    if (rule.recurring !== undefined) {
      if (isFromProperOfTime({ fromCalendarId, input: previousDef?.input ?? [] })) {
        throw new Error(`The Proper of Time cannot use a recurring date for '${id}'.`);
      }
      if (!isValidRecurrence(rule)) {
        throw new Error(`Invalid recurring date for '${id}'.`);
      }
      if (this.dateExceptions.length || this.alternativeTransferDateDefs.length) {
        throw new Error(`Recurring dates cannot have date exceptions or alternative transfer dates ('${id}').`);
      }
    }

    this.allowSimilarRankItems = input.allowSimilarRankItems ?? previousDef?.allowSimilarRankItems ?? false;
    const coincidence = input.memorialCoincidence ?? previousDef?.memorialCoincidence;
    if (coincidence) this.memorialCoincidence = coincidence;

    if (isLiturgicalDayProperOfTimeInput(input)) {
      this.commonsDef = previousDef?.commonsDef || [];
    } else {
      const commonsInput = input.commonsDef ? ([] as CommonDefinition[]).concat(input.commonsDef) : undefined;
      this.commonsDef = commonsInput || previousDef?.commonsDef || [];
    }

    this.isHolyDayOfObligation = input.isHolyDayOfObligation ?? previousDef?.isHolyDayOfObligation ?? false;

    this.isOptional = input.isOptional ?? previousDef?.isOptional ?? false;

    if (isLiturgicalDayProperOfTimeInput(input)) {
      const data = input as LiturgicalDayProperOfTimeInput;
      this.i18nDef = data.i18nDef;
    } else {
      this.i18nDef = input.customLocaleId ? [`names:${input.customLocaleId}`] : previousDef?.i18nDef || [`names:${id}`];
    }

    if (isLiturgicalDayProperOfTimeInput(input)) {
      this.seasons = input.seasons ?? [];
      this.periods = input.periods ?? [];
      this.calendarMetadata = input.calendarMetadata;
    } else {
      this.seasons = previousDef?.seasons ?? [];
      this.periods = previousDef?.periods ?? [];
      // Declared season coordinates belong to the original date, including day 1 of Easter.
      this.calendarMetadata = previousDef?.dateDef === this.dateDef ? previousDef.calendarMetadata : {};
    }

    this.martyrology = this.#retrieveMartyrologyData(id, input, fromCalendarId, previousDef);

    // Use a .reverse() twice to ensure that added titles on multiple martyrology items
    // are placed at the end of the array (not between the contained titles).
    this.titles = [
      ...new Set(this.martyrology.flatMap((m) => m.titles || []).reverse()),
    ].reverse();

    const martyrColors = isMartyr(this.titles) ? [Colors.Red] : [Colors.White];
    const colors: Color[] | undefined = safeWrapArray<Color>(input.colors);
    // this is a generally safe cast, there's no way in typescript to say "if this param is defined, the return type is always defined"
    const prevColors: Color[] = safeWrapArray<Color>(previousDef?.colors, martyrColors) as Color[];

    this.colors = colors ?? prevColors;

    this.cycles = {
      properCycle: input.properCycle ?? previousDef?.cycles.properCycle ?? ProperCycles.ProperOfSaints,
    };

    this.fromCalendarId = fromCalendarId;

    this.fromExtendedCalendars = previousDef?.fromExtendedCalendars.slice() ?? [];
    if (previousDef) {
      const diff = LiturgicalDayDef.#getLiturgicalDayDiff(previousDef, this);
      if (diff) this.fromExtendedCalendars.push(diff);
    }

    // Store input object, that will be required to generate a calendar bundle.
    this.input = [...(previousDef?.input || []), { ...input, fromCalendarId }];

    // Delete a date definition that has the `drop: true` property,
    if (input.drop) {
      if (!previousDef) {
        throw new Error(
          `In the '${fromCalendarId}' calendar, trying to drop a LiturgicalDay that doesn't exists: '${id}'.`
        );
      } else if (isFromProperOfTime(previousDef)) {
        throw new Error(
          `In the '${fromCalendarId}' calendar, you can't drop a LiturgicalDay from the Proper of Time: '${id}'.`
        );
      } else {
        delete this.#config.liturgicalDayDef[id];
      }

      return;
    }

    // Add or combine the new definition to the collection
    this.#config.liturgicalDayDef[id] = this;
  }

  /**
   * Return the corresponding Rank that correspond to a Precedence.
   * @private
   * @param precedence The Precedence type of the liturgical day.
   * @param id ID of the liturgical day.
   * @private
   */
  static precedenceToRank(precedence: Precedence, id: string): Rank {
    // Static public helper: uses the registered rite's rubrics (same answer the
    // instance path gets via `config.rubrics`).
    return getRite().rubrics.rankOf(precedence, id) as Rank;
  }

  /**
   * Retrieve the Martyrology items from the inherited LiturgicalDay object.
   * @param id ID of the LiturgicalDay to create.
   * @param input The definition of the liturgical day.
   * @param fromCalendarId
   * @param previousDef
   * @private
   */
  #retrieveMartyrologyData(
    id: Id,
    input: LiturgicalDayInput,
    fromCalendarId: Id,
    previousDef?: LiturgicalDayDef<V>
  ): MartyrologyItem[] {
    // Apply overrides to copies so the parent still holds the original values for the diff.
    const martyrology: MartyrologyItem[] = previousDef?.martyrology.map((item) => ({ ...item })) ?? [];

    // Initial definitions use catalog titles. Extensions build on overrides already applied to the working list.
    const titleSources = previousDef ? martyrology : undefined;

    // Only an initial definition defaults to the celebration's own ID.
    (input.martyrology ?? (previousDef ? [] : [id])).forEach((martyrologyId: string | MartyrologyItemRedefined) => {
      const pointer = typeof martyrologyId === 'string' ? { id: martyrologyId } : martyrologyId;

      // Add the matching Martyrology item in the Martyrology list defined above this forEach loop.
      if (this.#config.martyrologyCatalog[pointer.id]) {
        // Check if the matching Martyrology item already exists
        let martyrologyItem = martyrology.find((item) => item.id === pointer.id);

        // Otherwise, add it.
        if (!martyrologyItem) {
          martyrology.push(
            (martyrologyItem = {
              id: pointer.id,
              ...this.#config.martyrologyCatalog[pointer.id],
            })
          );
        }

        // Combine `hideTitles` if provided.
        if (typeof pointer.hideTitles === 'boolean') {
          martyrologyItem.hideTitles = pointer.hideTitles;
        }

        // Combine `count` if provided.
        if (typeof pointer.count === 'number' || pointer.count === 'many') {
          martyrologyItem.count = pointer.count;
        }

        // Combine specific martyrology item `titles`, if provided.
        if (pointer.titles) {
          martyrologyItem.titles = this.#combineTitles(pointer.titles, pointer.id, titleSources);
        }

        // If the Martyrology item is not found, it means this item is badly referenced in the date definition.
        // In this situation, romcal must report en error.
        // Note: romcal do not report an error when the liturgical day ID is used to find a martyrology item,
        // because this liturgical day definition may not be related to a martyrology item.
      } else if (input.martyrology) {
        // If the martyrology catalog as 0 items, we take the assumption that a new romcal instance
        // has been created, without a specified localized calendar. In this case romcal compute the
        // General Roman Calendar without localization and martyrology data.
        if (
          Object.keys(this.#config.martyrologyCatalog).length > 0 &&
          this.#config.calendarName === GENERAL_ROMAN_NAME
        ) {
          throw new Error(
            `In the '${fromCalendarId}' calendar, a LiturgicalDay with the ID '${martyrologyId}', have a badly referenced martyrology item: '${pointer.id}'.`
          );
        }
      }
    });

    // Combine `titles` from the main date definition, if provided.
    const titles = input.titles;
    if (titles) {
      martyrology.forEach((m) => {
        m.titles = this.#combineTitles(titles, m.id, titleSources);
      });
      if (martyrology.length === 0) {
        throw new Error(
          `In the '${fromCalendarId}' calendar, in the LiturgicalDay with the ID '${id}', you cannot add titles because there is no martyrology items associated.`
        );
      }
    }

    return martyrology;
  }

  #combineTitles(titlesDef: TitlesDef, id: Id, titleSources?: MartyrologyItem[]): RomcalTitles {
    if (Array.isArray(titlesDef)) return titlesDef;
    // Untyped calendar bundles may contain a single string instead of a list.
    if (typeof titlesDef !== 'object') return [];

    const base = titleSources?.find((item) => item.id === id)?.titles ?? this.#config.martyrologyCatalog[id].titles;
    return [
      ...new Set([
        ...(titlesDef.prepend ?? []),
        ...(base ?? []),
        ...(titlesDef.append ?? []),
      ]),
    ];
  }

  /**
   * Get a partial LiturgicalDay object containing the difference
   * between 2 LiturgicalDay objects that have the same date.
   * @private
   * @param dayA
   * @param dayB
   */
  static #getLiturgicalDayDiff<W extends Vocabulary>(
    dayA: LiturgicalDayDef<W>,
    dayB: LiturgicalDayDef<W>
  ): LiturgyDayDiff<W> | null {
    const diff = {
      // date
      // ...(dayA instanceof LiturgicalDay && dayB instanceof LiturgicalDay && dayA.date !== dayB.date
      //   ? { date: dayA.date }
      //   : {}),

      // dateDef
      ...(JSON.stringify(dayA.dateDef) !== JSON.stringify(dayB.dateDef) ? { dateDef: dayA.dateDef } : {}),

      // dateExceptions
      ...(JSON.stringify(dayA.dateExceptions) !== JSON.stringify(dayB.dateExceptions)
        ? { dateExceptions: dayA.dateExceptions }
        : {}),

      // alternativeTransferDateDefs
      ...(JSON.stringify(dayA.alternativeTransferDateDefs) !== JSON.stringify(dayB.alternativeTransferDateDefs)
        ? { alternativeTransferDateDefs: dayA.alternativeTransferDateDefs }
        : {}),

      // precedence
      ...(dayA.precedence !== dayB.precedence ? { precedence: dayA.precedence } : {}),

      // rank
      ...(dayA.rank !== dayB.rank ? { rank: dayA.rank } : {}),

      ...(dayA.memorialCoincidence !== undefined && dayA.memorialCoincidence !== dayB.memorialCoincidence
        ? { memorialCoincidence: dayA.memorialCoincidence }
        : {}),

      // commonsDef
      ...(JSON.stringify(dayA.commonsDef) !== JSON.stringify(dayB.commonsDef) ? { commonsDef: dayA.commonsDef } : {}),

      // isHolyDayOfObligation
      ...(dayA.isHolyDayOfObligation !== dayB.isHolyDayOfObligation
        ? { isHolyDayOfObligation: dayA.isHolyDayOfObligation }
        : {}),

      // isOptional
      ...(dayA.isOptional !== dayB.isOptional ? { isOptional: dayA.isOptional } : {}),

      // i18n
      ...(JSON.stringify(dayA.i18nDef) !== JSON.stringify(dayB.i18nDef) ? { i18nDef: dayA.i18nDef } : {}),

      // colors
      ...(dayA.colors
        .filter((x) => !dayB.colors.includes(x))
        .concat(dayB.colors.filter((x) => !dayA.colors.includes(x))).length
        ? { colors: dayA.colors }
        : {}),

      // titles
      ...(JSON.stringify(dayA.titles) !== JSON.stringify(dayB.titles) ? { titles: dayA.titles } : {}),

      // martyrology
      ...(dayA.martyrology.length !== dayB.martyrology.length ||
      dayA.martyrology.some((item, index) => item.id !== dayB.martyrology[index].id)
        ? { martyrology: dayA.martyrology.map((m) => m.id) }
        : {}),

      // cycles.properCycle
      ...(dayA.cycles.properCycle !== dayB.cycles.properCycle
        ? { cycles: { properCycle: dayA.cycles.properCycle } }
        : {}),
    };

    return Object.keys(diff).length ? { ...diff, fromCalendarId: dayA.fromCalendarId } : null;
  }
}
