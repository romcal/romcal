import { Algeria_Oran_En } from '@dist/rite-roman1969/bundles/algeria.oran';
import { Australia_En } from '@dist/rite-roman1969/bundles/australia';
import { Brazil_PtBr } from '@dist/rite-roman1969/bundles/brazil';
import { England_En } from '@dist/rite-roman1969/bundles/england';
import { GeneralRoman_En } from '@dist/rite-roman1969/bundles/general-roman';
import { HongKong_En } from '@dist/rite-roman1969/bundles/hong-kong';
import { Ireland_En } from '@dist/rite-roman1969/bundles/ireland';
import { Poland_En } from '@dist/rite-roman1969/bundles/poland';
import { Romcal } from '@internal/rite-roman1969';

import { type Bundle, datesOf, generate, idsOn, isoDate, withInputs } from './helpers/calendar';

const { addDays, getUtcDate, Ranks } = Romcal;

describe('Solemnities moved by a date exception', () => {
  // The Liturgy Office specifies the first available day before Palm Sunday.
  // https://www.liturgyoffice.org.uk/Calendar/Sunday/OT2Solemnities.shtml
  test.each([2035, 2046])('in England, St Joseph moves back past the feast of St Patrick in %i', async (year) => {
    const calendar = await generate(England_En, year);
    expect(await datesOf(England_En, year, 'joseph_spouse_of_mary')).toEqual([`${year}-03-16`]);
    expect(calendar[`${year}-03-16`][0].transfer).toStrictEqual({ from: `${year}-03-19` });
    expect(await idsOn(England_En, `${year}-03-17`)).toEqual(['patrick_of_ireland_bishop']);
  });

  // UNLY no. 60 assigns the Annunciation itself to this Monday when 25 March falls in Holy Week.
  test.each([1989, 2062])('in Oran, the Annunciation takes precedence over the cathedral dedication in %i', async (year) => {
    expect(await idsOn(Algeria_Oran_En, `${year}-04-03`)).toEqual(['annunciation_of_the_lord']);
    expect(await datesOf(Algeria_Oran_En, year, 'annunciation_of_the_lord')).toEqual([`${year}-04-03`]);
  });

  test.each([false, true])('in Poland, the transfer of St Adalbert respects 3 May (reversed=%s)', async (reverse) => {
    const bundle = reverse
      ? { ...Poland_En, inputs: Object.fromEntries(Object.entries(Poland_En.inputs).reverse()) } as Bundle
      : Poland_En;
    expect(await datesOf(bundle, 2038, 'our_lady_queen_of_poland')).toEqual(['2038-05-03']);
    expect(await datesOf(bundle, 2038, 'adalbert_of_prague_bishop')).toEqual(['2038-05-04']);
    expect((await generate(bundle, 2038))['2038-05-04'][0].transfer).toStrictEqual({ from: '2038-04-23' });
  });

  test('in Ireland, the Saturday for St Joseph is provisional until the calendar accounts for St Patrick', async () => {
    const romcal = new Romcal({ localizedCalendar: Ireland_En });
    const id = 'joseph_spouse_of_mary';
    expect((await romcal.getOneLiturgicalDay(id, { year: 2008 }))?.date).toBe('2008-03-15');
    expect((await romcal.getOneLiturgicalDay(id, { year: 2008, computeInWholeYear: true }))?.date).toBe('2008-03-14');
  });

  test('in Ireland, St Patrick keeps the assigned Saturday and St Joseph skips an occupied Friday', async () => {
    const bundle = withInputs(Ireland_En, {
      friday_feast: [{ dateDef: { month: 3, date: 14 }, precedence: Romcal.Precedences.GeneralFeast_7 }],
      saturday_feast: [{ dateDef: { month: 3, date: 15 }, precedence: Romcal.Precedences.GeneralFeast_7 }],
    });
    expect(await idsOn(bundle, '2008-03-15')).toEqual(['patrick_of_ireland_bishop']);
    expect(await idsOn(bundle, '2008-03-14')).toEqual(['friday_feast']);
    expect(await datesOf(bundle, 2008, 'joseph_spouse_of_mary')).toEqual(['2008-03-13']);
    expect((await generate(bundle, 2008))['2008-03-13'][0].transfer).toStrictEqual({ from: '2008-03-19' });
  });

  test('in Australia, a blocked Monday after Pentecost leaves Saturday closer than Tuesday', async () => {
    const bundle = withInputs(Australia_En, {
      monday_feast: [{ dateDef: { month: 5, date: 25 }, precedence: Romcal.Precedences.GeneralFeast_7 }],
    });
    const romcal = new Romcal({ localizedCalendar: bundle });
    const isolated = await romcal.getOneLiturgicalDay('our_lady_help_of_christians', { year: 2026 });
    expect(isolated?.date).toBe('2026-05-25');
    expect(await idsOn(bundle, '2026-05-25')).toEqual(['monday_feast']);
    expect(await datesOf(bundle, 2026, 'our_lady_help_of_christians')).toEqual(['2026-05-23']);
    expect((await generate(bundle, 2026))['2026-05-23'][0].transfer).toStrictEqual({ from: '2026-05-24' });
  });

  test.each([
    ['2024-04-21', '2024-04-22'], // Sunday of Easter
    ['2025-04-23', '2025-04-28'], // Easter Octave
    ['2026-05-24', '2026-05-25'], // Pentecost
  ])('an explicit assignment from %s to %s keeps its precedence', async (from, monday) => {
    const [year, month, date] = from.split('-').map(Number);
    const assigned = { month, date: Number(monday.slice(-2)) };
    const bundle = withInputs(GeneralRoman_En, {
      assigned_solemnity: [{
        dateDef: { month, date },
        dateExceptions: [{ ifIsSameAsDate: { month, date }, setDate: assigned }],
        precedence: Romcal.Precedences.GeneralSolemnity_3,
      }],
      local_solemnity: [
        { dateDef: assigned, precedence: Romcal.Precedences.ProperSolemnity_DedicationOfTheOwnChurch_4b },
      ],
    });
    expect(await datesOf(bundle, year, 'assigned_solemnity')).toEqual([monday]);
    expect(await idsOn(bundle, monday)).toEqual(['assigned_solemnity']);
    expect(await datesOf(bundle, year, 'local_solemnity')).toHaveLength(1);
  });

  test.each([true, false])('the last matching exception wins on the same Monday (fixed last=%s)', async (fixedLast) => {
    const sunday = { ifIsDayOfWeek: 0, setDate: { addDay: 1 } };
    const fixed = { ifIsSameAsDate: { month: 4, date: 21 }, setDate: { month: 4, date: 22 } };
    const bundle = withInputs(GeneralRoman_En, {
      solemnity: [{
        dateDef: { month: 4, date: 21 },
        dateExceptions: fixedLast ? [sunday, fixed] : [fixed, sunday],
        precedence: Romcal.Precedences.GeneralSolemnity_3,
      }],
      feast: [{ dateDef: { month: 4, date: 22 }, precedence: Romcal.Precedences.GeneralFeast_7 }],
    });
    const expected = fixedLast ? '2024-04-22' : '2024-04-23';
    expect(await datesOf(bundle, 2024, 'solemnity')).toEqual([expected]);
    expect((await generate(bundle, 2024))[expected][0].transfer).toStrictEqual({ from: '2024-04-21' });
  });

  test.each([{}, { ifIsYear: 2024 }])('a Monday proposed by a Sunday exception skips a feast (%j)', async (rule) => {
    const bundle = withInputs(GeneralRoman_En, {
      solemnity: [{
        dateDef: { dateFn: 'divineMercySunday', addDay: 14 },
        dateExceptions: [{ ...rule, ifIsDayOfWeek: 0, setDate: { addDay: 1 } }],
        precedence: Romcal.Precedences.GeneralSolemnity_3,
      }],
      feast: [{ dateDef: { month: 4, date: 22 }, precedence: Romcal.Precedences.GeneralFeast_7 }],
    });
    expect(await idsOn(bundle, '2024-04-22')).toEqual(['feast']);
    expect(await datesOf(bundle, 2024, 'solemnity')).toEqual(['2024-04-23']);
    expect((await generate(bundle, 2024))['2024-04-23'][0].transfer).toStrictEqual({ from: '2024-04-21' });
  });

  test('only the targeted civil year moves within a liturgical year', async () => {
    const localizedCalendar = withInputs(GeneralRoman_En, {
      andrew_apostle: [
        ...GeneralRoman_En.inputs.andrew_apostle,
        { dateExceptions: { ifIsYear: 2011, setDate: { subtractDay: 1 } } },
      ],
    });
    const calendar = await new Romcal({ localizedCalendar, scope: 'liturgical' }).generateCalendar(2012);
    expect(calendar['2011-11-29'][0]).toMatchObject({ id: 'andrew_apostle', transfer: { from: '2011-11-30' } });
    expect(calendar['2012-11-30'][0].id).toBe('andrew_apostle');
    expect(calendar['2012-11-30'][0]).not.toHaveProperty('transfer');
  });

  test('two occurrences of the same solemnity in a liturgical year keep their own exceptions', async () => {
    const localizedCalendar = withInputs(GeneralRoman_En, {
      solemnity: [{
        dateDef: { month: 11, date: 27 },
        dateExceptions: [
          { ifIsDayOfWeek: 0, setDate: { addDay: 1 } },
          { ifIsDayOfWeek: 1, setDate: { month: 11, date: 28 } },
        ],
        precedence: Romcal.Precedences.GeneralSolemnity_3,
      }],
      feast: [{ dateDef: { month: 11, date: 28 }, precedence: Romcal.Precedences.GeneralFeast_7 }],
    });
    const calendar = await new Romcal({ localizedCalendar, scope: 'liturgical' }).generateCalendar(2023);
    expect(calendar['2022-11-28'][0].id).toBe('feast');
    expect(calendar['2022-11-29'][0]).toMatchObject({ id: 'solemnity', transfer: { from: '2022-11-27' } });
    expect(calendar['2023-11-28'][0]).toMatchObject({ id: 'solemnity', transfer: { from: '2023-11-27' } });
  });

  test('the Monday after the Octave is also a candidate for a church title', async () => {
    const bundle = withInputs(GeneralRoman_En, {
      church_title: [{
        dateDef: { month: 4, date: 23 },
        dateExceptions: [{
          ifIsSameAsDate: { dateFn: 'divineMercySunday', subtractDay: 1 },
          setDate: { dateFn: 'divineMercySunday', addDay: 1 },
        }],
        precedence: Romcal.Precedences.ProperSolemnity_TitleOfTheOwnChurch_4c,
      }],
    });
    expect(await idsOn(bundle, '2022-04-25')).toEqual(['mark_evangelist']);
    expect(await datesOf(bundle, 2022, 'church_title')).toEqual(['2022-04-26']);
  });

  test('the same Monday can be assigned to a celebration outside Holy Week and the Octave', async () => {
    const bundle = withInputs(GeneralRoman_En, {
      assigned_solemnity: [{
        dateDef: { month: 4, date: 29 },
        dateExceptions: [{
          ifIsDayOfWeek: 2,
          setDate: { dateFn: 'divineMercySunday', addDay: 1 },
        }],
        precedence: Romcal.Precedences.GeneralSolemnity_3,
      }],
      local_solemnity: [{
        dateDef: { month: 4, date: 28 },
        precedence: Romcal.Precedences.ProperSolemnity_PrincipalPatron_4a,
      }],
    });
    expect(await idsOn(bundle, '2025-04-28')).toEqual(['assigned_solemnity']);
    expect(await datesOf(bundle, 2025, 'local_solemnity')).toEqual(['2025-04-29']);
  });

  test('in Brazil, St Thomas gives way to the Sunday on which St Peter and St Paul are celebrated', async () => {
    expect(await idsOn(Brazil_PtBr, '2022-07-03')).toEqual(['peter_and_paul_apostles']);
    expect(await datesOf(Brazil_PtBr, 2022, 'peter_and_paul_apostles')).toEqual(['2022-07-03']);
    expect(await datesOf(Brazil_PtBr, 2022, 'thomas_apostle')).toEqual([]);
  });

  test('in Hong Kong, the optional cathedral dedication stays alongside the Immaculate Conception', async () => {
    const id = 'immaculate_conception_of_the_blessed_virgin_mary';
    const calendar = await generate(HongKong_En, 2024);
    expect(calendar['2024-12-09']).toMatchObject([
      { id },
      { id: 'dedication_of_the_cathedral_of_the_immaculate_conception_hong_kong', isOptional: true },
    ]);
    expect(await datesOf(HongKong_En, 2024, id)).toEqual(['2024-12-09']);
  });
});

// St Adalbert in Poland and St George in England both fall on 23 April. From Palm Sunday through
// Divine Mercy Sunday, Romcal tries the Monday after Divine Mercy Sunday first. On other Sundays
// of Easter it tries the following Monday. If a feast or solemnity falls on that Monday, Romcal
// moves the patron's solemnity to the next eligible day.
describe.each([
  ['Poland', Poland_En, 'adalbert_of_prague_bishop'],
  ['England', England_En, 'george_of_lydda_martyr'],
])('The patron solemnity of %s (23 April)', (_country, bundle, id) => {
  test('is on 23 April when unimpeded, and on Monday 24 April on a Sunday of Easter', async () => {
    const problems: string[] = [];
    const cases = new Set<string>();
    for (let year = 1950; year <= 2050; year += 1) {
      const date = getUtcDate(year, 4, 23);
      const dates = new Romcal().dates(year);
      // Where it goes in Holy Week and the Octave of Easter is checked below.
      const inHolyWeekOrOctave =
        date.getTime() >= dates.palmSunday().getTime() && date.getTime() <= dates.divineMercySunday().getTime();
      if (inHolyWeekOrOctave) continue;

      const sunday = date.getUTCDay() === 0;
      const expected = isoDate(sunday ? addDays(date, 1) : date);
      cases.add(sunday ? 'Sunday of Easter' : 'unimpeded');
      const found = await datesOf(bundle, year, id);
      if (found.length !== 1 || found[0] !== expected || (await idsOn(bundle, expected))[0] !== id) {
        problems.push(`${year}: ${found.join()} instead of ${expected}`);
      }
    }
    expect(problems).toEqual([]);
    expect([...cases].sort()).toEqual(['Sunday of Easter', 'unimpeded']);
  });

  // The Monday after Divine Mercy Sunday is the first candidate. When it holds a day listed in nos. 1-8 of the table
  // of precedence (a feast, a solemnity), that day rules out the transfer (UNLY no. 60) and the solemnity goes to the
  // next day that is available.
  test('is on the first day from the Monday after Divine Mercy Sunday that holds no feast or solemnity', async () => {
    const problems: string[] = [];
    for (let year = 1950; year <= 2050; year += 1) {
      const dates = new Romcal().dates(year);
      const date = getUtcDate(year, 4, 23);
      const holyWeekOrOctave =
        date.getTime() >= dates.palmSunday().getTime() && date.getTime() <= dates.divineMercySunday().getTime();
      if (!holyWeekOrOctave) continue;

      const calendar = await generate(bundle, year);
      const found = await datesOf(bundle, year, id);
      const first = isoDate(addDays(dates.divineMercySunday(), 1));
      const expected = Object.keys(calendar)
        .filter((d) => d >= first)
        .find((d) => {
          const [celebration] = calendar[d];
          return celebration.id === id || ![Ranks.Feast, Ranks.Solemnity, Ranks.Sunday].includes(celebration.rank);
        });
      if (found.length !== 1 || found[0] !== expected) problems.push(`${year}: ${found.join()} instead of ${expected}`);
    }
    expect(problems).toEqual([]);
  });
});

describe('The patron solemnity of England (23 April) when the Monday after Divine Mercy Sunday is not available', () => {
  test.each([
    // The Liturgy Office: the feast of St Catherine of Siena, patron of Europe, rules out Monday 29 April 2019.
    [2019, '2019-04-29', 'catherine_of_siena_virgin', '2019-04-30'],
    // The 2022 Ordo (p. 2): the feast of St Mark rules out Monday 25 April 2022.
    [2022, '2022-04-25', 'mark_evangelist', '2022-04-26'],
  ])('in %i, St George is not on %s, where %s is kept, but on %s', async (year, monday, kept, expected) => {
    expect(await datesOf(England_En, year, 'george_of_lydda_martyr')).toEqual([expected]);
    expect((await idsOn(England_En, monday))[0]).toBe(kept);
  });
});
