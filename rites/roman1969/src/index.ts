import { calculateGregorianEasterDate, calculateJulianEasterDateToGregorianDate } from '@internal/easter';
import {
  AnchorException,
  AnchorTransferTarget,
  BaseCyclesMetadata,
  BundleInputs,
  CANONIZATION_LEVEL,
  COLORS,
  CalendarDefInputs,
  CalendarMetadata,
  CalendarScope,
  CanonizationLevel,
  CanonizationLevels,
  Color,
  Colors,
  DateDef,
  DateDefAddDay,
  DateDefDateFnAddDay,
  DateDefDateFnSubtractDay,
  DateDefException,
  DateDefExtended,
  DateDefMonthDate,
  DateDefMonthDowNthWeekInMonth,
  DateDefMonthLastDowInMonth,
  DateDefSubtractDay,
  Dates,
  DayOfWeek,
  FromCalendarId,
  GENERAL_ROMAN_NAME,
  Id,
  Inputs,
  LiturgicalDayConfigOutput,
  Locale,
  LocaleColors,
  LocaleLiturgicalDayNames,
  LocaleMonths,
  LocaleOrdinals,
  LocaleWeeks,
  MONTHS,
  MartyrologyCatalog,
  MartyrologyItem,
  MartyrologyItemPointer,
  MartyrologyItemRedefined,
  Month,
  MonthIndex,
  PATRON_TITLES,
  PERIODS,
  PRECEDENCES,
  PROPER_CYCLES,
  PROPER_OF_TIME_NAME,
  PSALTER_WEEKS,
  PartialCyclesDef,
  ParticularConfig,
  PatronTitle,
  Period,
  PlainCyclesMetadata,
  Precedence,
  Precedences,
  ProperCycle,
  ProperCycles,
  PsalterWeekCycle,
  PsalterWeekCycles,
  RANKS,
  Rank,
  Ranks,
  RanksFromPrecedence,
  RomcalBundle,
  RomcalBundleObject,
  RomcalConfigInput,
  RomcalConfigOutput,
  RomcalTitles,
  SEASONS,
  SEXES,
  SUNDAY_CYCLES,
  SaintCount,
  SaintDate,
  SaintDateDef,
  Season,
  Sex,
  Sexes,
  ShiftableAnchor,
  SundayCycle,
  SundayCycles,
  TITLES,
  TemporalOverrides,
  Title,
  TitlesDef,
  WEEKDAYS,
  WEEKDAY_CYCLES,
  Weekday,
  WeekdayCycle,
  WeekdayCycles,
  addDays,
  dateDifference,
  daysInMonth,
  getUtcDate,
  getUtcDateFromString,
  getWeekNumber,
  i18nDef,
  isColor,
  isInteger,
  isMartyr,
  isSameDate,
  isValidDate,
  rangeContainsDate,
  rangeOfDays,
  registerBaseCalendar,
  registerRite,
  startOfWeek,
  subtractsDays,
  toRomanNumber,
} from '@internal/generator';
import { version } from '@internal/package.json';

import { CalendarDef } from './calendar-def';
import { GeneralRoman } from './calendars/general-roman';
import { CALENDAR_PKG_NAMES, CALENDAR_VAR_NAMES } from './constants/calendars';
import { LOCALE_IDS, LOCALE_VAR_NAMES, LOCALES } from './constants/locales';
import {
  BaseLiturgicalDay,
  BaseLiturgicalDayDef,
  Calendar,
  CyclesMetadata,
  LiturgicalCalendar,
  LiturgicalDay,
  LiturgicalDayConfig,
  LiturgicalDayDef,
  LiturgicalDayDefinitions,
  LiturgicalDayInput,
  LiturgyDayDiff,
  RomcalCalendarMetadata,
  RomcalConfig,
} from './models';
import { Roman1969Rite } from './rite';
import { Unly1969Rubrics, Unly1969Vocabulary } from './rubrics';
import { Roman1969Vocabulary } from './vocabulary';

// The engine has no rite of its own: it has to be told which calendar sits underneath
// a particular one when no localized bundle is supplied, and which dates / rubrics /
// Proper of Time to use.
registerBaseCalendar<Roman1969Vocabulary>(GeneralRoman);
registerRite(Roman1969Rite);

/**
 * The vocabularies this rite celebrates under, named for the engine.
 *
 * The engine is written against any four strings; naming them here is what puts the
 * 1969 values back on romcal's public types, so a consumer still gets a `Rank` on a
 * day's rank rather than a bare string, and a switch over one stays exhaustive.
 */

class Romcal {
  readonly #config: RomcalConfig;

  #computedCalendars: Record<number, LiturgicalCalendar> = {};

  #dates: Record<number, Dates> = {};

  /**
   * Utility helpers to compute the date(s) of specific liturgical days or seasons.
   */
  constructor(config?: RomcalConfigInput) {
    this.#config = new RomcalConfig(config);
  }

  /**
   * Get the complete configuration, used to create and generate a calendar.
   */
  public get config(): RomcalConfigOutput {
    return this.#config.toObject();
  }

  /**
   * Sanitize the provided year
   * @param year
   * @private
   */
  static #sanitizeYear(year?: number | string): number | undefined {
    const y: number | undefined = typeof year === 'string' ? parseInt(year, 10) : year;
    if ((y !== undefined && !Number.isInteger(y)) || (isInteger(y) && (y < 0 || y > 9999))) {
      throw new Error('The provided year is incorrect');
    }
    return y;
  }

  /**
   * Dates library
   * @param year
   */
  dates(year?: number | string): Dates {
    const y = Romcal.#sanitizeYear(year);
    const ldConfig = new LiturgicalDayConfig(this.#config, y);
    if (this.#dates[ldConfig.year]) return this.#dates[ldConfig.year];
    // The engine holds these as the narrow set of dates it needs itself. This rite
    // supplied the class they were built from, so it can say what they really are.
    return (this.#dates[ldConfig.year] = ldConfig.dates as Dates);
  }

  /**
   * Look up a celebration without applying precedence. Some metadata may be incomplete.
   * For a recurring definition, return the first matching occurrence.
   * Set `computeInWholeYear` to return the first occurrence retained after applying precedence.
   *
   * Return `undefined` for an unknown ID and `null` if no date matches.
   * If precedence excludes every occurrence, the whole-year lookup returns
   * `null` for a recurring definition and `undefined` for a single-date definition.
   */
  getOneLiturgicalDay(
    id: Id,
    options: { year?: number | string; computeInWholeYear?: boolean } = {
      computeInWholeYear: false,
    }
  ): Promise<LiturgicalDay | null | undefined> {
    return new Promise((resolve, reject) => {
      try {
        const y = Romcal.#sanitizeYear(options.year);
        const ldConfig = new LiturgicalDayConfig(this.#config, y);

        this.getAllDefinitions()
          .then((definitions) => {
            const recurring = definitions[id]?.dateDef?.recurring;
            if (!options.computeInWholeYear || !recurring) {
              const partialLd = new Calendar(this.#config, ldConfig).getOneLiturgicalDay(id);
              if (!options.computeInWholeYear || !partialLd) return resolve(partialLd);
            }

            return this.generateCalendar(ldConfig.year).then((value) => {
              const first = Object.values(value).flat().find((d) => d.id === id);
              resolve(recurring && !first ? null : first);
            });
          })
          .catch(reject);
      } catch (e) {
        reject(e);
      }
    });
  }

  /**
   * Generate a liturgical calendar, within a Liturgical or Gregorian scope.
   */
  generateCalendar(year?: number | string): Promise<LiturgicalCalendar> {
    // Wrap the calendar computing process in a Promise.
    // Even if this method is called with async/await, this makes this method running in a microtask queue:
    // it does not run on the main thread, meaning other things can occur (click events, rendering, etc.).
    return new Promise((resolve, reject) => {
      try {
        const y = Romcal.#sanitizeYear(year);
        const ldConfig = new LiturgicalDayConfig(this.#config, y);

        // Return cached data, if the calendar has been already computed
        if (this.#computedCalendars[ldConfig.year]) {
          resolve(this.#computedCalendars[ldConfig.year]);
          return;
        }

        this.getAllDefinitions()
          .then(() => {
            this.#computedCalendars[ldConfig.year] = new Calendar(this.#config, ldConfig).generateCalendar();
            resolve(this.#computedCalendars[ldConfig.year]);
          })
          .catch(reject);
      } catch (e) {
        reject(e);
      }
    });
  }

  /**
   * Get all possible liturgical days from the currently selected calendar,
   * (including all possible inherited calendars until the General Roman Calendar,
   * and the Proper of the Time), outside the context of a specific year.
   */
  getAllDefinitions(): Promise<LiturgicalDayDefinitions> {
    return new Promise((resolve, reject) => {
      try {
        this.#config.calendarsDef.forEach((cal) => cal.buildAllDefinitions());
        resolve(this.#config.liturgicalDayDef);
      } catch (e) {
        reject(e);
      }
    });
  }

  /**
   * Get Romcal version
   */
  getVersion(): string {
    return Romcal.getVersion();
  }

  /**
   * Get Romcal version
   */
  static getVersion(): string {
    return version;
  }

  // constants/colors.ts
  static Colors = Colors;

  static COLORS: Color[] = COLORS;

  static isColor = isColor;

  // constants/cycles.ts
  static ProperCycles = ProperCycles;

  static PROPER_CYCLE = PROPER_CYCLES;

  static SundayCycles = SundayCycles;

  static SUNDAYS_CYCLE = SUNDAY_CYCLES;

  static WeekdayCycles = WeekdayCycles;

  static WEEKDAYS_CYCLE = WEEKDAY_CYCLES;

  static PsalterWeekCycles = PsalterWeekCycles;

  static PSALTER_WEEKS = PSALTER_WEEKS;

  // constants/general-calendars.ts
  static PROPER_OF_TIME_NAME = PROPER_OF_TIME_NAME;

  static GENERAL_ROMAN_NAME = GENERAL_ROMAN_NAME;

  static CanonizationLevels = CanonizationLevels;

  static CANONIZATION_LEVEL = CANONIZATION_LEVEL;

  static Sexes = Sexes;

  static SEXES = SEXES;

  static Titles = Title;

  static TITLES = TITLES;

  static isMartyr = isMartyr;

  static PatronTitles = PatronTitle;

  static PATRON_TITLES = PATRON_TITLES;

  // constants/months.ts
  static MONTHS = MONTHS;

  // constants/periods.ts
  static Periods = Period;

  static PERIODS = PERIODS;

  // constants/precedences.ts
  static Precedences = Precedences;

  static PRECEDENCES = PRECEDENCES;

  // constants/ranks.ts
  static Ranks = Ranks;

  static RANKS = RANKS;

  static RanksFromPrecedence = RanksFromPrecedence;

  // constants/seasons.ts
  static Seasons = Season;

  static SEASONS = SEASONS;

  // constants/weekdays.ts
  static WEEKDAYS = WEEKDAYS;

  // models/*
  static RomcalBundle = RomcalBundle;

  static Calendar = Calendar;

  static CalendarDef = CalendarDef;

  static RomcalConfig = RomcalConfig;

  static CyclesMetadata = CyclesMetadata;

  static LiturgicalDay = LiturgicalDay;

  static LiturgicalDayConfig = LiturgicalDayConfig;

  static LiturgicalDayDef = LiturgicalDayDef;

  // utils/dates.ts
  static getUtcDate = getUtcDate;

  static getUtcDateFromString = getUtcDateFromString;

  static addDays = addDays;

  static subtractsDays = subtractsDays;

  static isSameDate = isSameDate;

  static dateDifference = dateDifference;

  static startOfWeek = startOfWeek;

  static isValidDate = isValidDate;

  static daysInMonth = daysInMonth;

  static getWeekNumber = getWeekNumber;

  static computeGregorianEasterDate = calculateGregorianEasterDate;

  static computeJulianEasterDate = calculateJulianEasterDateToGregorianDate;

  static computeLunarNewYear = Dates.lunarNewYear;

  static rangeContainsDate = rangeContainsDate;

  static rangeOfDays = rangeOfDays;

  // utils/numbers.ts
  static toRomanNumber = toRomanNumber;

  // generated data from build
  static CALENDAR_VAR_NAMES = CALENDAR_VAR_NAMES;

  static CALENDAR_PKG_NAMES = CALENDAR_PKG_NAMES;

  static LOCALE_VAR_NAMES = LOCALE_VAR_NAMES;

  static LOCALE_IDS = LOCALE_IDS;

  static LOCALES = LOCALES;
}

export type { LiturgicalDayTransfer } from '@internal/generator';
export type { PlacementDateDef, RecurringDateDef } from './models';

export {
  Romcal,
  Roman1969Rite,
  Roman1969Vocabulary,
  Unly1969Rubrics,
  Unly1969Vocabulary,
  Calendar,
  CalendarDef,
  CyclesMetadata,
  LiturgicalDay,
  LiturgicalDayConfig,
  LiturgicalDayDef,
  RomcalBundle,
  RomcalConfig,
  // types/cycles-metadata.ts
  BaseCyclesMetadata,
  // types/liturgical-day.ts
  BaseLiturgicalDay,
  BaseLiturgicalDayDef,
  BundleInputs,
  // types/calendar-def.ts
  CalendarDefInputs,
  CalendarMetadata,
  CalendarScope,
  // constants/martyrology-metadata.ts
  CanonizationLevel,
  // constants/colors.ts
  Color,
  DateDef,
  DateDefAddDay,
  DateDefDateFnAddDay,
  DateDefDateFnSubtractDay,
  DateDefException,
  DateDefExtended,
  DateDefMonthDate,
  DateDefMonthDowNthWeekInMonth,
  DateDefMonthLastDowInMonth,
  DateDefSubtractDay,
  DayOfWeek,
  FromCalendarId,
  i18nDef,
  // types/common.ts
  Id,
  Inputs,
  // types/calendar.ts
  LiturgicalCalendar,
  // types/liturgical-day-config.ts
  LiturgicalDayConfigOutput,
  LiturgicalDayDefinitions,
  LiturgicalDayInput,
  LiturgyDayDiff,
  // types/locale.ts
  Locale,
  LocaleColors,
  LocaleLiturgicalDayNames,
  LocaleMonths,
  LocaleOrdinals,
  LocaleWeeks,
  MartyrologyCatalog,
  MartyrologyItem,
  MartyrologyItemPointer,
  MartyrologyItemRedefined,
  // constants/months.ts
  Month,
  MonthIndex,
  PartialCyclesDef,
  ParticularConfig,
  PatronTitle,
  // constants/periods.ts
  Period,
  PlainCyclesMetadata,
  // constants/precedences.ts
  Precedence,
  // constants/cycles.ts
  ProperCycle,
  PsalterWeekCycle,
  // constants/ranks.ts
  Rank,
  // types/bundle.ts
  RomcalBundleObject,
  RomcalCalendarMetadata,
  // types/config.ts
  AnchorException,
  AnchorTransferTarget,
  RomcalConfigInput,
  RomcalConfigOutput,
  ShiftableAnchor,
  TemporalOverrides,
  RomcalTitles,
  // types/martyrology.ts
  SaintCount,
  SaintDate,
  SaintDateDef,
  // constants/seasons.ts
  Season,
  Sex,
  SundayCycle,
  Title,
  TitlesDef,
  // constants/Weekday.ts
  Weekday,
  WeekdayCycle,
};
