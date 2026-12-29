import { GeneralRoman_En } from '@dist/rite-roman1969/bundles/general-roman';
import { UnitedStates_En } from '@dist/rite-roman1969/bundles/united-states';
import { Romcal, type LiturgicalDayInput, type RecurringDateDef } from '@internal/rite-roman1969';

import { datesOf, generate, idsOn, withInputs } from './helpers/calendar';

const saturday = 'saturday_memorial_of_the_blessed_virgin_mary';
const precedence = Romcal.Precedences.OptionalMemorial_12;

describe('The Blessed Virgin Mary on Saturday', () => {
  test('keeps the weekday and other optional memorials', async () => {
    const days = (await generate(GeneralRoman_En, 2025))['2025-02-08'];
    expect(days.map((day) => day.id)).toEqual([
      'ordinary_time_4_saturday',
      'jerome_emiliani',
      'josephine_bakhita_virgin',
      saturday,
    ]);
    const mary = days[3];
    expect(mary.weekday).toBe(days[0]);
    expect(mary).toMatchObject({
      name: 'The Blessed Virgin Mary on Saturday',
      colors: [Romcal.Colors.White],
      isOptional: true,
      rank: Romcal.Ranks.OptionalMemorial,
      precedence,
      dateDef: { recurring: 'weekly', dayOfWeek: 6, season: 'ORDINARY_TIME' },
    });
    expect(mary.transfer).toBeUndefined();
  });

  test('observes both parts of Ordinary Time and respects higher celebrations', async () => {
    const dates = await datesOf(UnitedStates_En, 2026, saturday);
    // USCCB Liturgical Calendar 2026, note 6b and the Saturday entries.
    expect(dates).toEqual([
      '2026-02-07',
      '2026-05-30',
      '2026-06-06',
      '2026-06-13',
      '2026-06-20',
      '2026-06-27',
      '2026-07-04',
      '2026-07-18',
      '2026-09-05',
      '2026-09-12',
      '2026-09-19',
      '2026-09-26',
      '2026-10-03',
      '2026-10-10',
      '2026-10-24',
      '2026-10-31',
      '2026-11-07',
      '2026-11-14',
      '2026-11-28',
    ]);
    expect(await idsOn(GeneralRoman_En, '2025-02-22')).toEqual(['chair_of_saint_peter_the_apostle']);
  });

  test('distinguishes the first Saturday from the first available Saturday', async () => {
    const romcal = new Romcal({ localizedCalendar: GeneralRoman_En });
    const year = 2026;
    expect((await romcal.getOneLiturgicalDay(saturday, { year }))?.date).toBe('2026-01-17');
    expect((await romcal.getOneLiturgicalDay(saturday, { year, computeInWholeYear: true }))?.date).toBe('2026-02-07');
  });

  test('a particular calendar can drop the recurring definition', async () => {
    const local = withInputs(GeneralRoman_En, { [saturday]: [...GeneralRoman_En.inputs[saturday], { drop: true }] });
    expect(await datesOf(local, 2026, saturday)).toEqual([]);
  });
});

describe('Recurring weekdays', () => {
  test('uses the preceding December for Advent in a liturgical year', async () => {
    const dateDef: RecurringDateDef = { recurring: 'weekly', dayOfWeek: 4, season: Romcal.Seasons.Advent };
    const input: LiturgicalDayInput = { precedence, dateDef };
    const localizedCalendar = withInputs(GeneralRoman_En, { thursday: [input] });
    const gregorian = new Romcal({ localizedCalendar });
    const liturgical = new Romcal({ localizedCalendar, scope: 'liturgical' });
    const year = 2026;
    expect((await gregorian.getOneLiturgicalDay('thursday', { year }))?.date).toBe('2026-12-03');
    expect((await liturgical.getOneLiturgicalDay('thursday', { year }))?.date).toBe('2025-12-04');
    const days = Object.values(await liturgical.generateCalendar(year)).flat().filter((d) => d.id === 'thursday');
    expect(days.map((d) => d.date)).toEqual(['2025-12-04', '2025-12-11', '2025-12-18']);
  });

  test('distinguishes no matching weekday, an impeded occurrence and an unknown ID', async () => {
    const season = Romcal.Seasons.PaschalTriduum;
    const localizedCalendar = withInputs(GeneralRoman_En, {
      tuesday: [{ precedence, dateDef: { recurring: 'weekly', dayOfWeek: 2, season } }],
      friday: [{ precedence, dateDef: { recurring: 'weekly', dayOfWeek: 5, season } }],
    });
    const romcal = new Romcal({ localizedCalendar });
    const year = 2026;
    expect((await romcal.getOneLiturgicalDay('friday', { year }))?.date).toBe('2026-04-03');
    expect(await romcal.getOneLiturgicalDay('friday', { year, computeInWholeYear: true })).toBeNull();
    for (const computeInWholeYear of [false, true]) {
      const options = { year, computeInWholeYear };
      expect(await romcal.getOneLiturgicalDay('tuesday', options)).toBeNull();
      expect(await romcal.getOneLiturgicalDay('unknown', options)).toBeUndefined();
    }
  });

  test('reports an unknown season in bundle data', async () => {
    const dateDef = { recurring: 'weekly', dayOfWeek: 6, season: 'ORDINARY_TIM' };
    const local = withInputs(GeneralRoman_En, { invalid: [{ precedence, dateDef }] });
    await expect(generate(local, 2026)).rejects.toThrow("Unknown season 'ORDINARY_TIM'");
  });

  test.each([
    { recurring: 'weekly', dayOfWeek: 6 },
    { recurring: 'weekly', dayOfWeek: 6, season: '' },
    { recurring: 'weekly', dayOfWeek: 6, season: null },
    { recurring: 'weekly', dayOfWeek: 7, season: 'ADVENT' },
    { recurring: 'weekly', dayOfWeek: 6, season: 'ADVENT', nthWeekInMonth: 2 },
    { recurring: 'weekly', dayOfWeek: 6, season: 'ADVENT', month: 1 },
    { recurring: 'monthly', dayOfWeek: 4, season: 'ADVENT', nthWeekInMonth: 3 },
  ])('rejects invalid bundle data %j', async (dateDef) => {
    const local = withInputs(GeneralRoman_En, { invalid: [{ precedence, dateDef }] });
    await expect(generate(local, 2026)).rejects.toThrow('Invalid recurring date');
  });

  test.each([
    { dateExceptions: [{ ifIsDayOfWeek: 6, setDate: { addDay: 1 } }] },
    { alternativeTransferDateDefs: [{ dateDef: { month: 1, date: 2 } }] },
  ])('rejects single-date rules on an inherited recurrence', async (override) => {
    const local = withInputs(GeneralRoman_En, { [saturday]: [...GeneralRoman_En.inputs[saturday], override] });
    await expect(generate(local, 2026)).rejects.toThrow('Recurring dates cannot have');
  });
});
