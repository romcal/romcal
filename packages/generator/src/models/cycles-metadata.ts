import {
  PSALTER_WEEKS,
  ProperCycle,
  PsalterWeekCycle,
  SUNDAY_CYCLES,
  SundayCycle,
  WEEKDAY_CYCLES,
  WeekdayCycle,
} from '../constants/cycles';
import { Season } from '../constants/seasons';
import { BaseCyclesMetadata, PlainCyclesMetadata } from '../types/cycles-metadata';
import { RomcalCalendarMetadata } from '../types/liturgical-day';
import { Vocabulary } from '../types/vocabulary';
import { getUtcDateFromString } from '../utils/dates';

import { RomcalConfig } from './config';

/**
 * A cycle metadata object, based on the contextual liturgical day & year
 */
export class CyclesMetadata<V extends Vocabulary = Vocabulary> implements BaseCyclesMetadata {
  properCycle: ProperCycle;

  #properCycleName?: string;

  sundayCycle: SundayCycle;

  #sundayCycleName?: string;

  weekdayCycle: WeekdayCycle;

  #weekdayCycleName?: string;

  psalterWeek: PsalterWeekCycle;

  #psalterWeekName?: string;

  readonly #config: RomcalConfig<V>;

  constructor(date: Date, calendar: RomcalCalendarMetadata<V>, properCycle: ProperCycle, config: RomcalConfig<V>) {
    this.#config = config;

    const year = parseInt(calendar.startOfLiturgicalYear, 10);

    // Compute cycle of the liturgical year,
    // and cache the data since they are the same for every day of the year
    if (!this.#config.cyclesCache[year]) {
      const firstSundayOfAdvent = getUtcDateFromString(calendar.startOfLiturgicalYear);

      let sundayCycle: SundayCycle;
      let weekdayCycle: WeekdayCycle;

      // Formula to calculate Sunday cycle (Year A, B, C)
      const thisSundayCycleIndex: number = (year + 2) % 3;
      const nextSundayCycleIndex: number = (year + 3) % 3;

      // If the date is on or after the First Sunday of Advent,
      // it is the next liturgical cycle
      if (date.getTime() >= firstSundayOfAdvent.getTime()) {
        sundayCycle = SUNDAY_CYCLES[nextSundayCycleIndex];
        weekdayCycle = WEEKDAY_CYCLES[year % 2];
      } else {
        sundayCycle = SUNDAY_CYCLES[thisSundayCycleIndex];
        weekdayCycle = WEEKDAY_CYCLES[(year + 1) % 2];
      }

      this.#config.cyclesCache[year] = {
        sundayCycle,
        weekdayCycle,
      };
    }

    // Get the psalter week cycle
    // Psalter week cycle restart to 1 at the beginning of each season.
    // There are two exceptions to this:
    // 1. During the first four days of Lent (Ash Wednesday to the next Saturday),
    // which are in week 4, to start on week 1 after the first sunday of lent.
    // 2. According to GILH §133, we should not restart the psalter week cycle
    // for Christmas Time. This is due the fact that the first day of the season
    // (December 25) does not always start on Sunday, unlike other seasons.
    // 3. According to GILH §133, the cycle restarts on Easter Sunday, not at the
    // beginning of the Paschal Triduum: the Triduum still uses the psalter week
    // of Holy Week (week 2), e.g. Psalm 71 at Evening Prayer of Holy Thursday.
    const weekIndex = (calendar.weekOfSeason % 4) - 1;
    // `calendar` is a required constructor argument (never nullish), so no optional chaining is needed here.
    const useChristmasPsalterWeek = Boolean(
      calendar.seasons.includes(Season.ChristmasTime) ? new Date(`${year}-12-25T00:00:00.000Z`).getUTCDay() : 0
    );
    const rotatedPsalterIdx = useChristmasPsalterWeek ? (2 + calendar.weekOfSeason) % 4 : (weekIndex + 4) % 4;
    const isTriduumNotEaster =
      calendar?.seasons.includes(Season.PaschalTriduum) && !calendar.seasons.includes(Season.EasterTime);
    const psalterWeek = isTriduumNotEaster ? PSALTER_WEEKS[1] : PSALTER_WEEKS[rotatedPsalterIdx];

    this.properCycle = properCycle;
    this.sundayCycle = this.#config.cyclesCache[year].sundayCycle;
    this.weekdayCycle = this.#config.cyclesCache[year].weekdayCycle;
    this.psalterWeek = psalterWeek;
  }

  get properCycleName(): string {
    if (this.#properCycleName !== undefined) return this.#properCycleName;
    this.#properCycleName = this.#config.i18next.t(`cycles:${this.properCycle.toLowerCase()}`);
    return this.#properCycleName;
  }

  get sundayCycleName(): string {
    if (this.#sundayCycleName !== undefined) return this.#sundayCycleName;
    this.#sundayCycleName = this.#config.i18next.t(`cycles:sunday_${this.sundayCycle.toLowerCase()}`);
    return this.#sundayCycleName;
  }

  get weekdayCycleName(): string {
    if (this.#weekdayCycleName !== undefined) return this.#weekdayCycleName;
    this.#weekdayCycleName = this.#config.i18next.t(`cycles:weekday_${this.weekdayCycle.toLowerCase()}`);
    return this.#weekdayCycleName;
  }

  get psalterWeekName(): string {
    if (this.#psalterWeekName !== undefined) return this.#psalterWeekName;
    this.#psalterWeekName = this.#config.i18next.t(`cycles:psalter_${this.psalterWeek.toLowerCase()}`);
    return this.#psalterWeekName;
  }

  toObject(): PlainCyclesMetadata {
    return {
      properCycle: this.properCycle,
      properCycleName: this.properCycleName,
      sundayCycle: this.sundayCycle,
      sundayCycleName: this.sundayCycleName,
      weekdayCycle: this.weekdayCycle,
      weekdayCycleName: this.weekdayCycleName,
      psalterWeek: this.psalterWeek,
      psalterWeekName: this.psalterWeekName,
    };
  }
}
