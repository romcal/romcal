import { England_En } from '@dist/rite-roman1969/bundles/england';
import { France_Fr } from '@dist/rite-roman1969/bundles/france';
import { France_Mende_Fr } from '@dist/rite-roman1969/bundles/france.mende';
import { GeneralRoman_En } from '@dist/rite-roman1969/bundles/general-roman';
import { Germany_En } from '@dist/rite-roman1969/bundles/germany';
import { Hungary_En } from '@dist/rite-roman1969/bundles/hungary';
import { Ireland_En } from '@dist/rite-roman1969/bundles/ireland';
import { Poland_En } from '@dist/rite-roman1969/bundles/poland';
import { Slovakia_Sk } from '@dist/rite-roman1969/bundles/slovakia';
import { CommonDefinition, Precedences, dateDifference } from '@internal/generator';
import {
  CalendarScope,
  Id,
  LiturgicalCalendar,
  LiturgicalDay,
  LiturgicalDayDef,
  Period,
  Romcal,
  RomcalBundleObject,
  Season,
} from '@internal/rite-roman1969';

const { Colors, isMartyr, Titles, Ranks, getUtcDate, getUtcDateFromString, isSameDate, subtractsDays } = Romcal;

describe('Testing calendar generation functions', () => {
  test('Each item should have an ID', async () => {
    const calendar = await new Romcal().generateCalendar();
    const result = Object.values(calendar)
      .flat()
      .every((value) => Object.prototype.hasOwnProperty.call(value, 'id'));
    expect(result).toBeTruthy();
  });

  describe('When calling the calendarFor() method without a query', () => {
    let nonLeapYearDates: LiturgicalCalendar;
    let leapYearDates: LiturgicalCalendar;

    beforeEach(async () => {
      nonLeapYearDates = await new Romcal().generateCalendar(2018);
      leapYearDates = await new Romcal().generateCalendar(2020);
    });

    test('Each object should contain the required properties', async () => {
      const requiredIds = [
        'id',
        'date',
        'dateDef',
        'dateExceptions',
        'precedence',
        'rank',
        'isHolyDayOfObligation',
        'isOptional',
        'i18nDef',
        'seasons',
        'periods',
        'colors',
        'calendar',
        'cycles',
        'fromCalendarId',
        'fromExtendedCalendars',
      ];

      const test: boolean = Object.values(nonLeapYearDates)
        .flat()
        .every(
          (d) =>
            requiredIds.every((k) => Object.prototype.hasOwnProperty.call(d, k)) &&
            d.name !== undefined &&
            d.rankName !== undefined &&
            d.seasonNames !== undefined &&
            d.colorNames !== undefined
        );

      expect(test).toBeTruthy();
    });

    test('Array should be 365 days long on non-leap years', async () => {
      expect(Object.keys(nonLeapYearDates)).toHaveLength(365);
    });

    test('Array should be 366 days long on leap years', async () => {
      expect(Object.keys(leapYearDates)).toHaveLength(366);
    });
  });

  describe('Testing calendar functions', () => {
    describe('When requesting the liturgical year', () => {
      let year: number;
      let start: Date;
      let end: Date;
      let calendar: LiturgicalCalendar;
      let calendarArr: LiturgicalDay[][];

      beforeEach(async () => {
        const romcal = new Romcal({ scope: 'liturgical' });
        year = new Date().getUTCFullYear();
        start = romcal.dates(year).firstSundayOfAdvent();
        end = subtractsDays(romcal.dates(year).firstSundayOfAdvent(year), 1);
        calendar = await romcal.generateCalendar(year);
        calendarArr = Object.values(calendar);
      });

      test('Should start on the 1st Sunday of Advent and end on the Saturday after Christ the King', () => {
        expect(isSameDate(getUtcDateFromString(calendarArr[0][0].date), start)).toBeTruthy();
        expect(isSameDate(getUtcDateFromString(calendarArr[calendarArr.length - 1][0].date), end)).toBeTruthy();
      });
    });

    describe('When requesting the calendar year', () => {
      test('Should start on Jan 1 and end on Dec 31', async () => {
        const calendarArr = Object.values(await new Romcal().generateCalendar());
        const firstDate = calendarArr[0][0];
        const lastDate = calendarArr.reverse()[0][0];
        expect(getUtcDateFromString(firstDate.date).getUTCMonth()).toEqual(0);
        expect(getUtcDateFromString(firstDate.date).getUTCDate()).toEqual(1);
        expect(getUtcDateFromString(lastDate.date).getUTCMonth()).toEqual(11);
        expect(getUtcDateFromString(lastDate.date).getUTCDate()).toEqual(31);
      });
    });
  });

  describe('Testing liturgical colors', () => {
    test('The proper color of a Memorial or a Feast is white except for martyrs in which case it is red, and All Souls which is purple', async () => {
      const defs: LiturgicalDayDef[] = Object.values(
        (await new Romcal({
          localizedCalendar: GeneralRoman_En,
        }).getAllDefinitions()) as unknown as LiturgicalDayDef[][]
      ).flat();

      defs
        .filter(
          (d) => d.rank === Ranks.Feast && !d.titles.includes(Titles.Apostle) && !d.titles.includes(Titles.Evangelist)
        )
        .forEach((d) => {
          if (d.id === 'exaltation_of_the_holy_cross' || d.id === 'mark_evangelist') {
            expect(d.colors[0]).toEqual(Colors.Red);
          } else if (d.id === 'commemoration_of_all_the_faithful_departed') {
            expect(d.colors[0]).toEqual(Colors.Purple);
            expect(d.colors[1]).toEqual(Colors.Black);
          } else if (isMartyr(d.titles)) {
            expect(d.colors[0]).toEqual(Colors.Red);
          } else {
            expect(d.colors[0]).toEqual(Colors.White);
          }
        });

      defs
        .filter(
          (d) =>
            [Ranks.Memorial, Ranks.OptionalMemorial].includes(d.rank) &&
            !d.titles.includes(Titles.Apostle) &&
            !d.titles.includes(Titles.Evangelist)
        )
        .forEach((d) => {
          if (isMartyr(d.titles) || d.id === 'passion_of_saint_john_the_baptist') {
            expect(d.colors[0]).toEqual(Colors.Red);
          } else {
            expect(d.colors[0]).toEqual(Colors.White);
          }
        });
    });

    test('The proper color for the Chair of Peter and the Conversion of St. Paul is white, although both St. Peter and St. Paul were martyrs.', async () => {
      const dates = Object.values(await new Romcal().generateCalendar(2022))
        .flat()
        .filter((d) => ['chair_of_saint_peter_the_apostle', 'conversion_of_saint_paul_the_apostle'].includes(d.id));
      expect(dates.length).toBe(2);
      dates.forEach((d) => expect(d.colors[0]).toEqual(Colors.White));
    });
  });

  describe('Testing calendar cycles', () => {
    let calendar2020: LiturgicalDay[];
    let calendar2021: LiturgicalDay[];
    let calendar2022: LiturgicalDay[];
    let easter2020: LiturgicalDay | undefined;
    let easter2021: LiturgicalDay | undefined;
    let easter2022: LiturgicalDay | undefined;
    let christmas2020: LiturgicalDay | undefined;
    let christmas2021: LiturgicalDay | undefined;
    let christmas2022: LiturgicalDay | undefined;

    beforeEach(async () => {
      calendar2020 = Object.values(await new Romcal().generateCalendar(2020)).flat();
      calendar2021 = Object.values(await new Romcal().generateCalendar(2021)).flat();
      calendar2022 = Object.values(await new Romcal().generateCalendar(2022)).flat();

      easter2020 = calendar2020.find((item) => item.id === 'easter_sunday');
      easter2021 = calendar2021.find((item) => item.id === 'easter_sunday');
      easter2022 = calendar2022.find((item) => item.id === 'easter_sunday');

      christmas2020 = calendar2020.find((item) => item.id === 'nativity_of_the_lord');
      christmas2021 = calendar2021.find((item) => item.id === 'nativity_of_the_lord');
      christmas2022 = calendar2022.find((item) => item.id === 'nativity_of_the_lord');
    });

    test('Should have the right sunday cycle', async () => {
      expect(easter2020?.cycles.sundayCycle).toBe('YEAR_A');
      expect(easter2021?.cycles.sundayCycle).toBe('YEAR_B');
      expect(easter2022?.cycles.sundayCycle).toBe('YEAR_C');

      expect(christmas2020?.cycles.sundayCycle).toBe('YEAR_B');
      expect(christmas2021?.cycles.sundayCycle).toBe('YEAR_C');
      expect(christmas2022?.cycles.sundayCycle).toBe('YEAR_A');
    });

    test('Should have the right weekday cycle', async () => {
      expect(easter2020?.cycles.weekdayCycle).toBe('YEAR_2');
      expect(easter2021?.cycles.weekdayCycle).toBe('YEAR_1');
      expect(easter2022?.cycles.weekdayCycle).toBe('YEAR_2');

      expect(christmas2020?.cycles.weekdayCycle).toBe('YEAR_1');
      expect(christmas2021?.cycles.weekdayCycle).toBe('YEAR_2');
      expect(christmas2022?.cycles.weekdayCycle).toBe('YEAR_1');
    });
  });

  describe('Testing calendar metadata', () => {
    const testCalendarMetadata = async (scope: CalendarScope): Promise<void> => {
      for (let year = 2010; year <= 2050; year += 1) {
        const romcal = new Romcal({ scope });
        const data: LiturgicalDay[] = Object.values(await romcal.generateCalendar(year)).flatMap((d) => d[0]);

        let currentSeason = data[0].seasons;
        let weekOfSeason = scope === 'liturgical' ? 0 : Math.ceil((8 + new Date(data[0].date).getUTCDay()) / 7);
        let dayOfSeason = scope === 'liturgical' ? 0 : 7;
        let dayOfWeek = new Date(data[0].date).getUTCDay();

        let dayOfOrdinaryTime = 0;
        const lastDayOfOT = subtractsDays(
          romcal.dates(scope === 'liturgical' ? year + 1 : year).firstSundayOfAdvent(),
          1
        );

        const nthDayOfWeekInMonth: Record<number, number | undefined> = {
          0: undefined,
          1: undefined,
          2: undefined,
          3: undefined,
          4: undefined,
          5: undefined,
          6: undefined,
        };

        for (let i = 0; i < data.length; i += 1) {
          const day = data[i];
          const date = new Date(day.date);
          const dow = date.getUTCDay();

          // Compute data for current day
          if (!currentSeason.some((s) => day.seasons.includes(s)) || day.id === 'easter_sunday') {
            dayOfSeason = 0;
            weekOfSeason = 0;

            if (day.periods.includes(Period.LateOrdinaryTime) && dayOfSeason === 0) {
              weekOfSeason = 35 - Math.ceil((dateDifference(lastDayOfOT, date) + 1) / 7);
            }
          }
          currentSeason = day.seasons;

          // Days of week
          if (nthDayOfWeekInMonth[dow] === undefined) nthDayOfWeekInMonth[dow] = Math.ceil(date.getUTCDate() / 7) - 1;
          if (date.getUTCDate() === 1) {
            for (let j = 0; j < 7; j += 1) {
              nthDayOfWeekInMonth[j] = 0;
            }
          }
          nthDayOfWeekInMonth[dow] = (nthDayOfWeekInMonth[dow] ?? 0) + 1;
          expect(day.calendar.nthDayOfWeekInMonth).toBe(nthDayOfWeekInMonth[dow]);

          // Day of season
          dayOfSeason += 1;
          if (day.seasons.includes(Season.OrdinaryTime)) {
            dayOfOrdinaryTime += 1;
            dayOfSeason = dayOfOrdinaryTime;
          }
          expect(day.calendar.dayOfSeason).toBe(dayOfSeason);

          // Week of season
          if (dayOfSeason === 1) {
            weekOfSeason = day.seasons.includes(Season.Lent) ? 0 : 1;
          }
          expect(day.calendar.weekOfSeason).toBe(weekOfSeason);

          // Day of week
          expect(dow).toBe(dayOfWeek);
          expect(day.calendar.dayOfWeek).toBe(dayOfWeek);

          // Compute data for next day
          dayOfWeek += 1;
          if (dayOfWeek === 7) {
            dayOfWeek = 0;
            weekOfSeason += 1;
          }
        }
      }
    };

    test('Testing calendar metadata in a gregorian scope, from 2010 to 2050', async () => {
      await testCalendarMetadata('gregorian');
    });

    test('Testing calendar metadata in a liturgical scope, from 2010 to 2050', async () => {
      await testCalendarMetadata('liturgical');
    });
  });

  describe('Testing Commons definition property', () => {
    test('Saints Basil and Gregory Nazianzen have no Commons definition', async () => {
      const allSaintsInGeneralCalendar: LiturgicalDay = (await new Romcal().getOneLiturgicalDay(
        'basil_the_great_and_gregory_nazianzen_bishops'
      ))!;
      expect(allSaintsInGeneralCalendar.commonsDef).toEqual([CommonDefinition.None]);
    });
    test('Hilary of Poitiers has a Commons definition with two items', async () => {
      const allSaintsInGeneralCalendar: LiturgicalDay = (await new Romcal().getOneLiturgicalDay(
        'hilary_of_poitiers_bishop'
      ))!;
      expect(allSaintsInGeneralCalendar.commonsDef).toEqual([
        CommonDefinition.Bishops,
        CommonDefinition.DoctorsOfTheChurch,
      ]);
    });
  });

  describe('Testing Holy Days of Obligation', () => {
    test('All Saints should be a Holy Day of obligation', async () => {
      const allSaintsInGeneralCalendar: LiturgicalDay = (await new Romcal().getOneLiturgicalDay('all_saints'))!;
      expect(allSaintsInGeneralCalendar.isHolyDayOfObligation).toBeTruthy();

      const allSaintsInEnglandCalendar: LiturgicalDay = (await new Romcal({
        localizedCalendar: England_En,
      }).getOneLiturgicalDay('all_saints'))!;
      expect(allSaintsInEnglandCalendar.isHolyDayOfObligation).toBeTruthy();
    });

    test('Saint Patrick is a Holy Day of obligation in Ireland', async () => {
      const saintPatrickBishop: LiturgicalDay = (await new Romcal({
        localizedCalendar: Ireland_En,
      }).getOneLiturgicalDay('patrick_of_ireland_bishop'))!;
      expect(saintPatrickBishop.isHolyDayOfObligation).toBeTruthy();
    });

    test('Easter Monday, Pentecost Monday and St. Stephen are Holy Days of obligation in Germany and Hungary', async () => {
      const germanyCal = await new Romcal({ localizedCalendar: Germany_En });
      const hungaryCal = await new Romcal({ localizedCalendar: Hungary_En });

      const getDayAfter = async (romcal: Romcal, id: Id): Promise<LiturgicalDay> => {
        const { date } = (await romcal.getOneLiturgicalDay(id))!;
        const calendar = await romcal.generateCalendar();
        const dayAfter = Object.values(calendar)[Object.keys(calendar).findIndex((k) => k === date) + 1];
        return dayAfter[0];
      };

      expect((await getDayAfter(germanyCal, 'easter_sunday')).isHolyDayOfObligation).toBeTruthy();
      expect((await getDayAfter(hungaryCal, 'easter_sunday')).isHolyDayOfObligation).toBeTruthy();
      expect((await getDayAfter(germanyCal, 'pentecost_sunday')).isHolyDayOfObligation).toBeTruthy();
      expect((await getDayAfter(hungaryCal, 'pentecost_sunday')).isHolyDayOfObligation).toBeTruthy();
      expect((await getDayAfter(germanyCal, 'nativity_of_the_lord')).isHolyDayOfObligation).toBeTruthy();
      expect((await getDayAfter(hungaryCal, 'nativity_of_the_lord')).isHolyDayOfObligation).toBeTruthy();
    });

    test('All Sundays are Holy Days of obligation', async () => {
      const allSundays = Object.values(await new Romcal().generateCalendar())
        .flat()
        .filter((d) => d.calendar.dayOfWeek === 0);

      expect(allSundays.every((sunday) => sunday.isHolyDayOfObligation)).toBeTruthy();
    });
  });

  describe('Testing the "drop" functionality for national calendars', () => {
    let testDates: LiturgicalDay[];

    beforeAll(async () => {
      testDates = Object.values(await new Romcal({ localizedCalendar: Slovakia_Sk }).generateCalendar(2020)).flat();
    });

    test('A dropped liturgical day should not be appended in the final calendar', () => {
      const date = testDates.find((d) => isSameDate(getUtcDateFromString(d.date), getUtcDate(2020, 12, 4)));
      expect(date?.id).not.toEqual(
        'cyril_constantine_the_philosopher_monk_and_methodius_michael_of_thessaloniki_bishop'
      );
    });
  });

  describe('Testing the Easter Date calculation', () => {
    it('should calculate the Gregorian Easter date for the year 2019', async () => {
      const calendar = Object.values(await new Romcal().generateCalendar(2019)).flat();
      const easter = calendar.find((item) => item.id === 'easter_sunday');
      expect(easter?.date).toEqual('2019-04-21');
    });

    it('should calculate the Julian Easter date for the year 2019', async () => {
      const calendar = Object.values(
        await new Romcal({ easterCalculationType: 'julian' }).generateCalendar(2019)
      ).flat();
      const easter = calendar.find((item) => item.id === 'easter_sunday');
      expect(easter?.date).toEqual('2019-04-28');
    });
  });

  describe('Calendar Output Options', () => {
    it.each([false, true])('serializes day and weekday names (calculateProperties=%s)', async (calculateProperties) => {
      const calendar = await new Romcal({
        localizedCalendar: GeneralRoman_En,
        outputOptions: { calculateProperties },
      }).generateCalendar(2025);

      const [memorial] = calendar['2025-01-02'];
      const [weekday, patrick] = calendar['2025-03-17'];
      const output = (day: LiturgicalDay) => (calculateProperties ? day : day.toJson());
      const serialized = output(patrick);

      expect(output(memorial)).toMatchObject({
        id: 'basil_the_great_and_gregory_nazianzen_bishops',
        seasonNames: ['Christmas Time'],
        colorNames: ['white'],
      });
      expect(output(weekday)).not.toHaveProperty('weekday');
      expect(serialized.weekday).not.toHaveProperty('toJson');
      expect(JSON.parse(JSON.stringify(serialized))).toMatchObject({
        id: 'patrick_of_ireland_bishop',
        seasonNames: ['Lent'],
        colors: [],
        colorNames: [],
        weekday: {
          id: 'lent_2_monday',
          name: 'Monday of the second week of Lent',
          rankName: 'weekday',
          seasonNames: ['Lent'],
          colorNames: ['purple'],
        },
      });
    });

    it('keeps the original weekday instance when serializing a memorial', async () => {
      const calendar = await new Romcal({ localizedCalendar: GeneralRoman_En }).generateCalendar(2025);
      const [weekday, patrick] = calendar['2025-03-17'];
      const serialized = patrick.toJson();

      expect(patrick.weekday).toBe(weekday);
      expect(serialized.weekday).not.toBe(weekday);
      expect(JSON.parse(JSON.stringify(patrick)).weekday).not.toHaveProperty('name');
    });

    it('should calculate localized fields', async () => {
      const calendar = Object.values(
        await new Romcal({
          localizedCalendar: GeneralRoman_En,
          outputOptions: {
            calculateProperties: true,
          },
        }).generateCalendar(2025)
      ).flat();

      calendar.forEach((day) => {
        const flatDay = JSON.parse(JSON.stringify(day));
        expect(flatDay.name).toMatch(day.date === '2025-04-14' ? 'Monday of Holy Week' : '');
        expect(typeof flatDay.name).toEqual('string');
      });
    });

    it('should not calculate localized fields', async () => {
      const calendar = Object.values(
        await new Romcal({
          outputOptions: {
            calculateProperties: false,
          },
        }).generateCalendar(2024)
      ).flat();

      calendar.forEach((day) => {
        expect(typeof JSON.parse(JSON.stringify(day)).name).toEqual('undefined');
      });
    });
  });
});

describe('Testing the alternativeTransferDateDefs property', () => {
  it('should not have a dedication_of_consecrated_churches defined on the General Roman Calendar', async () => {
    const calendar = Object.values(await new Romcal().generateCalendar(2024)).flat();
    const day = calendar.find((item) => item.id === 'dedication_of_consecrated_churches');
    expect(day).toBeUndefined();
  });

  it('should have a dedication_of_consecrated_churches defined on the calendar of France with an alternative transfert date', async () => {
    const calendar = Object.values(await new Romcal({ localizedCalendar: France_Fr }).generateCalendar(2024)).flat();
    const day = calendar.find((item) => item.id === 'dedication_of_consecrated_churches');
    expect(day?.date).toEqual('2024-10-25');
    expect(day?.alternativeTransferDateDefs).toEqual([{ dateDef: { month: 10, lastDayOfWeekInMonth: 0 } }]);
  });

  it('should have a dedication_of_consecrated_churches defined on the calendar of Slovakia with no alternative transfert date', async () => {
    const calendar = Object.values(await new Romcal({ localizedCalendar: Slovakia_Sk }).generateCalendar(2024)).flat();
    const day = calendar.find((item) => item.id === 'dedication_of_consecrated_churches');
    expect(day?.date).toEqual('2024-10-26');
    expect(day?.alternativeTransferDateDefs).toEqual([]);
  });

  it('should give the Commemoration of All the Faithful Departed its own precedence (UNLY 59, n. 3)', async () => {
    // 2027-11-02 is a Tuesday; 2025-11-02 is a Sunday in Ordinary Time, which the commemoration outranks.
    for (const [year, date] of [
      [2027, '2027-11-02'],
      [2025, '2025-11-02'],
    ] as const) {
      const calendar = await new Romcal({ localizedCalendar: GeneralRoman_En }).generateCalendar(year);
      const allSouls = calendar[date][0];
      expect(allSouls.id).toBe('commemoration_of_all_the_faithful_departed');
      expect(allSouls.precedence).toBe(Precedences.CommemorationOfAllTheFaithfulDeparted_3);
      expect(allSouls.rank).toBe(Ranks.Solemnity);
    }
  });

  it('should keep the optional dedication_of_consecrated_churches of France when October 25th is a Sunday', async () => {
    const calendar = await new Romcal({ localizedCalendar: France_Fr }).generateCalendar(2026);
    const days = calendar['2026-10-25'];
    expect(days[0].rank).toEqual(Ranks.Sunday);
    const dedication = days.find((item) => item.id === 'dedication_of_consecrated_churches');
    expect(dedication?.rank).toEqual(Ranks.Solemnity);
    expect(dedication?.isOptional).toBe(true);
  });

  it('should keep the optional dedication_of_consecrated_churches of Mende when October 25th is an obligatory memorial', async () => {
    const calendar = await new Romcal({ localizedCalendar: France_Mende_Fr }).generateCalendar(2024);
    const days = calendar['2024-10-25'];
    expect(days[0].id).toEqual('hilary_of_mende_bishop');
    expect(days[0].rank).toEqual(Ranks.Memorial);
    const dedication = days.find((item) => item.id === 'dedication_of_consecrated_churches');
    expect(dedication?.rank).toEqual(Ranks.Solemnity);
    expect(dedication?.isOptional).toBe(true);
  });

  it('should keep the optional dedication_of_consecrated_churches of Poland on the last Sunday of October', async () => {
    const calendar = await new Romcal({ localizedCalendar: Poland_En }).generateCalendar(2024);
    const days = calendar['2024-10-27'];
    expect(days[0].rank).toEqual(Ranks.Sunday);
    const dedication = days.find((item) => item.id === 'dedication_of_consecrated_churches');
    expect(dedication?.rank).toEqual(Ranks.Solemnity);
    expect(dedication?.isOptional).toBe(true);
  });
});

describe('Testing the Elevated Memorial option', () => {
  it('should get two optional memorials on January 20th on the General Roman Calendar', async () => {
    const calendar = Object.values(await new Romcal().generateCalendar(2024)).flat();
    const optionalMemorials = calendar.filter(
      (item) => item.date === '2024-10-16' && item.rank === Ranks.OptionalMemorial
    );

    expect(optionalMemorials.length).toBe(2);
    expect(optionalMemorials[0].id).toBe('hedwig_of_silesia_religious');
    expect(optionalMemorials[1].id).toBe('margaret_mary_alacoque_virgin');
  });

  it('should elevate the memorial of Saint Margaret Mary Alacoque to a General Memorial', async () => {
    const calendar = Object.values(
      await new Romcal({ elevatedMemorialIds: ['margaret_mary_alacoque_virgin'] }).generateCalendar(2024)
    ).flat();
    const optionalMemorials = calendar.filter(
      (item) => item.date === '2024-10-16' && item.rank === Ranks.OptionalMemorial
    );
    const memorials = calendar.filter((item) => item.date === '2024-10-16' && item.rank === Ranks.Memorial);

    expect(optionalMemorials.length).toBe(0);
    expect(memorials.length).toBe(1);
    expect(memorials[0].id).toBe('margaret_mary_alacoque_virgin');
    expect(memorials[0].precedence).toBe(Precedences.GeneralMemorial_10);
  });

  it('should elevate the memorial of Saint Gall to a Proper Memorial', async () => {
    const calendar = Object.values(
      await new Romcal({
        localizedCalendar: Slovakia_Sk,
        elevatedMemorialIds: ['gall_of_switzerland_abbot'],
      }).generateCalendar(2024)
    ).flat();
    const optionalMemorials = calendar.filter(
      (item) => item.date === '2024-10-16' && item.rank === Ranks.OptionalMemorial
    );
    const memorials = calendar.filter((item) => item.date === '2024-10-16' && item.rank === Ranks.Memorial);

    expect(optionalMemorials.length).toBe(0);
    expect(memorials.length).toBe(1);
    expect(memorials[0].id).toBe('gall_of_switzerland_abbot');
    expect(memorials[0].precedence).toBe(Precedences.ProperMemorial_11b);
  });

  it('should keep only the first defined memorial if multiple optional memorials are elevated for the same day', async () => {
    const calendar = Object.values(
      await new Romcal({
        elevatedMemorialIds: ['margaret_mary_alacoque_virgin', 'hedwig_of_silesia_religious'],
      }).generateCalendar(2024)
    ).flat();
    const optionalMemorials = calendar.filter(
      (item) => item.date === '2024-10-16' && item.rank === Ranks.OptionalMemorial
    );
    const memorials = calendar.filter((item) => item.date === '2024-10-16' && item.rank === Ranks.Memorial);

    expect(optionalMemorials.length).toBe(0);
    expect(memorials.length).toBe(1);
    expect(memorials[0].id).toBe('hedwig_of_silesia_religious');
  });

  describe('Lunar New Year dateFn resolution (UTC offset of the calendar)', () => {
    const makeTestBundle = (utcOffset: number): RomcalBundleObject => ({
      ...GeneralRoman_En,
      calendarName: 'test_lunar_new_year',
      inputs: {
        ...GeneralRoman_En.inputs,
        lunar_new_year_test: [
          {
            dateDef: { dateFn: 'lunarNewYear', dateArgs: [utcOffset] },
            // A solemnity, so that the Presentation of the Lord (2 February 2030) and a Sunday (3 February 2030)
            // do not take the date away from the celebration.
            precedence: 'GENERAL_SOLEMNITY_3',
            commonsDef: 'None',
            fromCalendarId: 'test_lunar_new_year',
          },
        ],
      },
      i18n: {
        ...GeneralRoman_En.i18n,
        names: {
          ...GeneralRoman_En.i18n.names,
          lunar_new_year_test: 'Lunar New Year Test',
        },
      },
    });

    // The offset of the calendar must reach the Lunar New Year computation when the calendar is generated. 2028
    // separates UTC+9 from UTC+7 and UTC+8, and 2030 separates UTC+7 from UTC+8 and UTC+9, so that an offset that
    // is ignored or replaced by another one cannot give the expected date for every row.
    test.each([
      [2028, 7, '2028-01-26'],
      [2028, 8, '2028-01-26'],
      [2028, 9, '2028-01-27'],
      [2030, 7, '2030-02-02'],
      [2030, 8, '2030-02-03'],
      [2030, 9, '2030-02-03'],
    ])('a celebration of Lunar New Year in %i with the UTC+%i offset is placed on %s', async (year, utcOffset, date) => {
      const calendar = await new Romcal({ localizedCalendar: makeTestBundle(utcOffset) }).generateCalendar(year);
      const entry = calendar[date].find((d) => d.id === 'lunar_new_year_test');
      expect(entry).toBeDefined();
      expect(entry!.name).toBe('Lunar New Year Test');
    });
  });
});

describe('Unknown dateFn', () => {
  test('throws when dateFn does not match a Dates method', async () => {
    const localizedCalendar: RomcalBundleObject = {
      ...GeneralRoman_En,
      calendarName: 'test_unknown_date_fn',
      inputs: {
        ...GeneralRoman_En.inputs,
        unknown_date_fn_test: [
          {
            dateDef: { dateFn: 'notARealDateFn' as 'easterSunday' },
            precedence: 'PROPER_FEAST_8F',
            commonsDef: 'None',
            fromCalendarId: 'test_unknown_date_fn',
          },
        ],
      },
    };

    await expect(new Romcal({ localizedCalendar }).generateCalendar(2025)).rejects.toThrow(
      "Unknown dateFn 'notARealDateFn'"
    );
  });
});

describe('Testing calendar snapshots', () => {
  test('General Roman Calendar in gregorian year', async () => {
    const gregorianCalendar2020 = await new Romcal().generateCalendar(2020);
    const gregorianCalendar2021 = await new Romcal().generateCalendar(2021);
    const gregorianCalendar2022 = await new Romcal().generateCalendar(2022);

    expect(gregorianCalendar2020).toMatchSnapshot();
    expect(gregorianCalendar2021).toMatchSnapshot();
    expect(gregorianCalendar2022).toMatchSnapshot();
  });

  test('General Roman Calendar in liturgical year', async () => {
    const liturgicalCalendar2020 = await new Romcal({ scope: 'liturgical' }).generateCalendar(2020);
    const liturgicalCalendar2021 = await new Romcal({ scope: 'liturgical' }).generateCalendar(2021);
    const liturgicalCalendar2022 = await new Romcal({ scope: 'liturgical' }).generateCalendar(2022);

    expect(liturgicalCalendar2020).toMatchSnapshot();
    expect(liturgicalCalendar2021).toMatchSnapshot();
    expect(liturgicalCalendar2022).toMatchSnapshot();
  });
});
