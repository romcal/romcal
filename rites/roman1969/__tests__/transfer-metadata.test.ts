import { Brazil_En } from '@dist/rite-roman1969/bundles/brazil';
import { England_En } from '@dist/rite-roman1969/bundles/england';
import { France_Paris_En } from '@dist/rite-roman1969/bundles/france.paris';
import { GeneralRoman_En } from '@dist/rite-roman1969/bundles/general-roman';
import { Wales_En } from '@dist/rite-roman1969/bundles/wales';
import { Romcal } from '@internal/rite-roman1969';

import { type Bundle, generate } from './helpers/calendar';

describe('Transfer metadata', () => {
  test.each(['gregorian', 'liturgical'] as const)('uses the Welsh Ordo for St David in 2017 (%s)', async (scope) => {
    const romcal = new Romcal({ localizedCalendar: Wales_En, scope });
    const id = 'david_of_wales_bishop';
    for (const computeInWholeYear of [false, true]) {
      const david = await romcal.getOneLiturgicalDay(id, { year: 2017, computeInWholeYear });
      expect(david?.date).toBe('2017-02-28');
      expect(david?.transfer).toStrictEqual({ from: '2017-03-01' });
    }

    const calendar = await romcal.generateCalendar(2017);
    expect(calendar['2017-03-01'][0].id).toBe('ash_wednesday');
    expect(Object.values(calendar).flat().filter((day) => day.id === id)).toHaveLength(1);
  });

  test.each([false, true])('reports both dates for St David in Wales (calculateProperties=%s)', async (calculateProperties) => {
    const romcal = new Romcal({ localizedCalendar: Wales_En, outputOptions: { calculateProperties } });
    const id = 'david_of_wales_bishop';
    const original = await romcal.getOneLiturgicalDay(id, { year: 2028 });
    expect(original?.date).toBe('2028-03-01');
    expect(original).not.toHaveProperty('transfer');

    const david = await romcal.getOneLiturgicalDay(id, { year: 2028, computeInWholeYear: true });
    expect(david?.date).toBe('2028-03-02');
    expect(david?.transfer).toStrictEqual({
      from: '2028-03-01',
      candidateDates: ['2028-02-29', '2028-03-02'],
    });
    expect(JSON.parse(JSON.stringify(david)).transfer).toEqual(david?.transfer);
    expect((await romcal.generateCalendar(2028))['2028-03-01'][0]).not.toHaveProperty('transfer');
  });

  test('keeps the original date through a date exception and a further conflict with St Mark', async () => {
    const romcal = new Romcal({ localizedCalendar: England_En });
    const id = 'george_of_lydda_martyr';
    const george = await romcal.getOneLiturgicalDay(id, { year: 2022 });
    expect(george?.date).toBe('2022-04-25');
    expect(george?.transfer).toStrictEqual({ from: '2022-04-23' });
    const observed = await romcal.getOneLiturgicalDay(id, { year: 2022, computeInWholeYear: true });
    expect(observed?.date).toBe('2022-04-26');
    expect(observed?.transfer).toStrictEqual({ from: '2022-04-23' });
  });

  test('reports a date exception alone, including one in the preceding civil year', async () => {
    const calendar = await new Romcal({ scope: 'liturgical' }).generateCalendar(2020);
    expect(calendar['2019-12-09'][0].transfer).toStrictEqual({ from: '2019-12-08' });
  });

  test('omits transfer when the final exception restores the original date', async () => {
    const calendar = await generate(Brazil_En, 2025);
    expect(calendar['2025-06-29'][0].id).toBe('peter_and_paul_apostles');
    expect(calendar['2025-06-29'][0]).not.toHaveProperty('transfer');
  });

  test('uses the Paris definition of the Holy Name of Jesus as its own date', async () => {
    const calendar = await generate(France_Paris_En, 2025);
    const holyName = calendar['2025-01-04'].find((day) => day.id === 'most_holy_name_of_jesus');
    expect(holyName?.fromExtendedCalendars).toContainEqual({
      fromCalendarId: 'general_roman',
      dateDef: { month: 1, date: 3 },
    });
    expect(holyName).not.toHaveProperty('transfer');
  });

  test('reports the ruling on the Baptist without offering alternatives', async () => {
    const calendar = await generate(GeneralRoman_En, 2022);
    expect(calendar['2022-06-23'][0].transfer).toStrictEqual({ from: '2022-06-24' });
    expect(calendar['2022-06-24'][0]).not.toHaveProperty('transfer');
  });

  test('uses the date returned by the local Epiphany rule as the original date', async () => {
    const calendar = await generate(England_En, 2024);
    const epiphany = calendar['2024-01-07'][0];
    expect(epiphany.id).toBe('epiphany_of_the_lord');
    expect(epiphany).not.toHaveProperty('transfer');
  });

  test('omits the alternative when another solemnity takes it', async () => {
    const definition = { dateDef: { month: 6, date: 14 }, precedence: Romcal.Precedences.GeneralSolemnity_3 };
    const bundle = {
      ...GeneralRoman_En,
      inputs: { ...GeneralRoman_En.inputs, first: [definition], second: [definition], third: [definition] },
    } as Bundle;
    const calendar = await generate(bundle, 2022);
    expect(calendar['2022-06-15'][0].transfer).toStrictEqual({ from: '2022-06-14' });
    expect(calendar['2022-06-13'][0].transfer).toStrictEqual({ from: '2022-06-14' });
  });

  test('drops the original tie when the celebration is transferred a second time', async () => {
    const bundle = {
      ...GeneralRoman_En,
      inputs: {
        ...GeneralRoman_En.inputs,
        fixed: [{ dateDef: { month: 6, date: 22 }, precedence: Romcal.Precedences.GeneralSolemnity_3 }],
        local: [{ dateDef: { month: 6, date: 22 }, precedence: Romcal.Precedences.ProperSolemnity_PrincipalPatron_4a }],
      },
    } as Bundle;
    // The local solemnity moves to the 23rd, then the Baptist arrives from the 24th.
    const calendar = await generate(bundle, 2022);
    expect(calendar['2022-06-25'][0].id).toBe('local');
    expect(calendar['2022-06-25'][0].transfer).toStrictEqual({ from: '2022-06-22' });
  });
});
