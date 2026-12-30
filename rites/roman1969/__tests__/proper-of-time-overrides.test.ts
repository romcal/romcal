import { Belgium_En } from '@dist/rite-roman1969/bundles/belgium';
import { GeneralRoman_En } from '@dist/rite-roman1969/bundles/general-roman';
import { Period, Romcal } from '@internal/rite-roman1969';

import { withInputs } from './helpers/calendar';

describe('Proper of Time overrides', () => {
  test.each([
    ['gregorian', 366],
    ['liturgical', 371],
  ] as const)('keeps 1 January in the %s calendar when an override repeats the inherited value', async (scope, count) => {
    const localizedCalendar = withInputs(GeneralRoman_En, {
      mary_mother_of_god: [{ fromCalendarId: 'local', isHolyDayOfObligation: true }],
    });
    const romcal = new Romcal({ localizedCalendar, scope });
    const calendar = await romcal.generateCalendar(2028);
    const expected = {
      id: 'mary_mother_of_god',
      date: '2028-01-01',
      isHolyDayOfObligation: true,
      fromCalendarId: 'local',
      fromExtendedCalendars: [],
      calendar: { dayOfSeason: 8 },
      periods: expect.arrayContaining([Period.ChristmasOctave]),
    };

    expect(Object.keys(calendar)).toHaveLength(count);
    expect(calendar['2028-01-01']).toMatchObject([expected]);
    expect(await romcal.getOneLiturgicalDay(expected.id, { year: 2028 })).toMatchObject(expected);
    const inYear = await romcal.getOneLiturgicalDay(expected.id, { year: 2028, computeInWholeYear: true });
    expect(inYear).toMatchObject(expected);
  });

  test('keeps 1 January when only the second override changes a value', async () => {
    const localizedCalendar = withInputs(GeneralRoman_En, {
      mary_mother_of_god: [
        Belgium_En.inputs.mary_mother_of_god[0],
        { fromCalendarId: 'parent' },
        { fromCalendarId: 'child', isHolyDayOfObligation: false },
      ],
    });
    const calendar = await new Romcal({ localizedCalendar }).generateCalendar(2028);

    expect(calendar['2028-01-01']).toMatchObject([
      {
        id: 'mary_mother_of_god',
        isHolyDayOfObligation: false,
        fromCalendarId: 'child',
        fromExtendedCalendars: [{ fromCalendarId: 'parent', isHolyDayOfObligation: true }],
      },
    ]);
  });

  test('retains the period calculated from the date of an extended Sunday', async () => {
    const localizedCalendar = withInputs(GeneralRoman_En, {
      second_sunday_after_christmas: [{ fromCalendarId: 'local' }],
    });
    const calendar = await new Romcal({ localizedCalendar }).generateCalendar(2028);
    expect(calendar['2028-01-02']).toMatchObject([
      {
        id: 'second_sunday_after_christmas',
        fromCalendarId: 'local',
        periods: [Period.DaysBeforeEpiphany, Period.ChristmasToPresentationOfTheLord],
      },
    ]);
  });

  test.each([
    ['gregorian', '2028-12-25', '2027-12-25'],
    ['liturgical', '2027-12-25', '2028-12-25'],
  ] as const)('uses the %s year for Christmas when loading a liturgical bundle', async (scope, date, outside) => {
    const source = new Romcal({ localizedCalendar: GeneralRoman_En, scope: 'liturgical' });
    const definitions = await source.getAllDefinitions();
    const localizedCalendar = withInputs(GeneralRoman_En, {
      nativity_of_the_lord: [
        ...definitions.nativity_of_the_lord.input,
        { fromCalendarId: 'local', isHolyDayOfObligation: true },
      ],
    });
    const calendar = await new Romcal({ localizedCalendar, scope }).generateCalendar(2028);
    expect(calendar[date]).toMatchObject([{ id: 'nativity_of_the_lord', fromCalendarId: 'local' }]);
    expect(calendar[outside]).toBeUndefined();
  });

  test('preserves the first day of Easter and the first psalter week', async () => {
    const localizedCalendar = withInputs(GeneralRoman_En, {
      easter_sunday: [{ fromCalendarId: 'local', dateDef: { yearOffset: 0, dateFn: 'easterSunday' } }],
    });
    const calendar = await new Romcal({ localizedCalendar }).generateCalendar(2028);
    expect(calendar['2028-04-16'][0]).toMatchObject({
      id: 'easter_sunday',
      calendar: { dayOfSeason: 1, weekOfSeason: 1 },
      cycles: { psalterWeek: 'WEEK_1' },
    });
  });

  test('uses the destination weekday when a date exception moves a day', async () => {
    const localizedCalendar = withInputs(GeneralRoman_En, {
      ordinary_time_1_saturday: [
        { fromCalendarId: 'local', dateExceptions: [{ ifIsDayOfWeek: 6, setDate: { addDay: 2 } }] },
      ],
    });
    const romcal = new Romcal({ localizedCalendar });
    const day = await romcal.getOneLiturgicalDay('ordinary_time_1_saturday', { year: 2028 });
    expect(day).toMatchObject({ date: '2028-01-17', calendar: { dayOfWeek: 1, weekOfSeason: 2 } });
  });

  test('keeps the period of Corpus Christi when Belgium overrides the obligation', async () => {
    const calendar = await new Romcal({ localizedCalendar: Belgium_En }).generateCalendar(2028);
    expect(calendar['2028-06-18'][0]).toMatchObject({
      id: 'most_holy_body_and_blood_of_christ',
      periods: [Period.LateOrdinaryTime],
    });
  });
});
