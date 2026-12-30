import { France_En, France_Fr } from '@dist/rite-roman1969/bundles/france';
import { France_Lyon_En } from '@dist/rite-roman1969/bundles/france.lyon';
import { France_Toulouse_En } from '@dist/rite-roman1969/bundles/france.toulouse';
import { GeneralRoman_En, GeneralRoman_Fr } from '@dist/rite-roman1969/bundles/general-roman';
import { Ireland_En } from '@dist/rite-roman1969/bundles/ireland';
import { Poland_En } from '@dist/rite-roman1969/bundles/poland';
import { Portugal_En } from '@dist/rite-roman1969/bundles/portugal';
import { Scotland_En } from '@dist/rite-roman1969/bundles/scotland';
import { UnitedStates_En } from '@dist/rite-roman1969/bundles/united-states';
import { Romcal, Unly1969Rubrics } from '@internal/rite-roman1969';

import { type Bundle, generate, idsOn, withInputs } from './helpers/calendar';

const { Precedences, Ranks } = Romcal;
const heart = 'immaculate_heart_of_mary';
const saturday = 'saturday_memorial_of_the_blessed_virgin_mary';
const june13Options = ['ordinary_time_10_saturday', heart, 'anthony_of_padua_priest', saturday];

const reverseDefinitions = (bundle: Bundle): Bundle => ({
  ...bundle,
  inputs: Object.fromEntries(Object.entries(bundle.inputs).reverse()),
});

describe('Coinciding obligatory memorials', () => {
  test.each([
    ['2025-06-28', GeneralRoman_En, 'ordinary_time_12_saturday', 'irenaeus_of_lyon_bishop'],
    ['2026-06-13', GeneralRoman_En, 'ordinary_time_10_saturday', 'anthony_of_padua_priest'],
    ['2027-06-05', GeneralRoman_En, 'ordinary_time_9_saturday', 'boniface_of_mainz_bishop'],
    ['2026-06-13', Poland_En, 'ordinary_time_10_saturday', 'anthony_of_padua_priest'],
    ['2026-06-13', UnitedStates_En, 'ordinary_time_10_saturday', 'anthony_of_padua_priest'],
    ['2027-06-05', UnitedStates_En, 'ordinary_time_9_saturday', 'boniface_of_mainz_bishop'],
    ['2020-06-20', Ireland_En, 'ordinary_time_11_saturday', 'irish_martyrs'],
  ] as const)('keeps the weekday and makes both memorials optional on %s (#%#)', async (date, localizedCalendar, weekday, saint) => {
    const romcal = new Romcal({ localizedCalendar, scope: 'liturgical' });
    const calendar = await romcal.generateCalendar(Number(date.slice(0, 4)));
    const optional = {
      rank: Ranks.OptionalMemorial,
      precedence: Precedences.OptionalMemorial_12,
      rankName: 'optional memorial',
      isOptional: true,
    };
    expect(calendar[date][1].weekday).toBe(calendar[date][0]);
    expect(calendar[date][0].colors).toEqual([Romcal.Colors.Green]);
    expect(calendar[date]).toMatchObject([
      { id: weekday, rank: Ranks.Weekday, isOptional: false },
      { id: heart, ...optional },
      { id: saint, ...optional },
      { id: saturday, ...optional },
    ]);
  });

  test.each(['2025-06-28', '2026-06-13', '2027-06-05'])('follows the French national ordo on %s', async (date) => {
    const calendar = await generate(France_Fr, Number(date.slice(0, 4)));
    expect(calendar[date]).toMatchObject([
      {
        id: heart,
        rank: Ranks.Memorial,
        isOptional: false,
        memorialCoincidence: 'prevails',
        fromCalendarId: 'france',
        fromExtendedCalendars: [{ fromCalendarId: 'general_roman', memorialCoincidence: 'makeAllOptional' }],
      },
    ]);
  });

  test('uses the calendar independently of the language', async () => {
    expect(await idsOn(France_En, '2026-06-13')).toEqual([heart]);
    const calendar = await generate(GeneralRoman_Fr, 2026);
    const days = calendar['2026-06-13'];
    expect(days.map((day) => day.id)).toEqual(june13Options);
    expect(days.slice(1).map((day) => day.rankName)).toEqual(['mémoire facultative', 'mémoire facultative', 'mémoire facultative']);
  });

  test('applies the inherited French rule to the three memorials in Toulouse in 2026', async () => {
    // The provincial ordo for 2025 (p. 91) allows either St Aventin or St Anthony on 13 June.
    expect(await idsOn(France_Toulouse_En, '2025-06-13')).toEqual([
      'aventin_of_larboust_martyr',
      'anthony_of_padua_priest',
    ]);
    // The 2026 result follows calendar inheritance. The 2025 ordo does not cover this coincidence.
    expect(await idsOn(France_Toulouse_En, '2026-06-13')).toEqual([heart]);
  });

  test('allows a local calendar to restore the general rule', async () => {
    const local = withInputs(France_En, {
      [heart]: [...France_En.inputs[heart], { memorialCoincidence: 'makeAllOptional' }],
    });
    expect(await idsOn(local, '2026-06-13')).toEqual(june13Options);
  });

  test('the general rule makes all three coinciding memorials optional in either order', async () => {
    const local = withInputs(France_Toulouse_En, {
      [heart]: [...France_Toulouse_En.inputs[heart], { memorialCoincidence: 'makeAllOptional' }],
    });
    for (const bundle of [local, reverseDefinitions(local)]) {
      const calendar = await generate(bundle, 2026);
      const option = { rank: Ranks.OptionalMemorial, isOptional: true };
      expect(calendar['2026-06-13']).toMatchObject([
        { rank: Ranks.Weekday },
        { id: heart, ...option },
        { id: 'aventin_of_larboust_martyr', ...option },
        { id: 'anthony_of_padua_priest', ...option },
        { id: saturday, ...option },
      ]);
    }
  });

  test('a privileged weekday in Lent keeps its own rules for memorials', async () => {
    const local = withInputs(GeneralRoman_En, {
      local_memorial: [{
        dateDef: { month: 3, date: 7 },
        precedence: Precedences.ProperMemorial_11b,
        memorialCoincidence: 'makeAllOptional',
      }],
    });
    const calendar = await generate(local, 2025);
    expect(calendar['2025-03-07']).toMatchObject([
      { id: 'friday_after_ash_wednesday' },
      { rank: Ranks.Memorial, isOptional: true },
      { id: 'local_memorial', rank: Ranks.Memorial, isOptional: true },
    ]);
  });

  test('applies makeAllOptional to a local memorial without the Immaculate Heart', async () => {
    const local = withInputs(GeneralRoman_En, {
      local_memorial: [
        {
          dateDef: { month: 6, date: 13 },
          precedence: Precedences.ProperMemorial_11b,
          memorialCoincidence: 'makeAllOptional',
        },
      ],
    });
    const calendar = await generate(local, 2025);
    expect(calendar['2025-06-13']).toMatchObject([
      { rank: Ranks.Weekday },
      { id: 'local_memorial', rank: Ranks.OptionalMemorial, isOptional: true },
      { id: 'anthony_of_padua_priest', rank: Ranks.OptionalMemorial, isOptional: true },
    ]);
  });

  test('prevails takes priority over makeAllOptional even when the latter sorts first', async () => {
    const id = 'anthony_of_padua_priest';
    const local = withInputs(GeneralRoman_En, {
      [id]: [...GeneralRoman_En.inputs[id], { memorialCoincidence: 'prevails' }],
    });
    const calendar = await generate(local, 2026);
    expect(calendar['2026-06-13'].map((day) => day.id)).toEqual([id]);
    expect(calendar['2026-06-13'][0].fromExtendedCalendars).toEqual([]);
  });

  test('the celebration ID alone does not trigger a change of rank', async () => {
    const unmarked = withInputs(GeneralRoman_En, {
      [heart]: [{ ...GeneralRoman_En.inputs[heart][0], memorialCoincidence: undefined }],
    });
    const calendar = await generate(unmarked, 2026);
    expect(calendar['2026-06-13']).toMatchObject([{ rank: Ranks.Memorial, isOptional: false }]);
  });

  test('lists the Immaculate Heart first among the options in either definition order', async () => {
    expect(await idsOn(reverseDefinitions(GeneralRoman_En), '2026-06-13')).toEqual(june13Options);
  });

  test('orders multiple makeAllOptional triggers consistently', async () => {
    const local = withInputs(GeneralRoman_En, {
      anthony_of_padua_priest: [...GeneralRoman_En.inputs.anthony_of_padua_priest, { memorialCoincidence: 'makeAllOptional' }],
    });
    const expected = ['ordinary_time_10_saturday', 'anthony_of_padua_priest', heart, saturday];
    expect(await idsOn(local, '2026-06-13')).toEqual(expected);
    expect(await idsOn(reverseDefinitions(local), '2026-06-13')).toEqual(expected);
  });

  test('resolves a prevailing memorial from frozen JSON in either order', async () => {
    const romcal = new Romcal({ localizedCalendar: France_En });
    const mary = await romcal.getOneLiturgicalDay(heart, { year: 2026 });
    const anthony = await romcal.getOneLiturgicalDay('anthony_of_padua_priest', { year: 2026 });
    if (!mary || !anthony) throw new Error('Missing memorial');
    const first = Object.freeze(JSON.parse(JSON.stringify(mary.toJson())));
    const second = Object.freeze(JSON.parse(JSON.stringify(anthony.toJson())));
    expect(first.memorialCoincidence).toBe('prevails');
    for (const days of [[first, second], [second, first]]) {
      expect(Unly1969Rubrics.resolveOccurrences({ date: first.date, days }).onDate).toEqual([first]);
    }
  });

  test('only changes the rank for the year of the coincidence, including in JSON output', async () => {
    const romcal = new Romcal({ localizedCalendar: GeneralRoman_En, outputOptions: { calculateProperties: true } });
    const calendar = await romcal.generateCalendar(2026);
    expect(JSON.parse(JSON.stringify(calendar['2026-06-13'][1]))).toMatchObject({
      rank: Ranks.OptionalMemorial,
      rankName: 'optional memorial',
      memorialCoincidence: 'makeAllOptional',
      precedence: Precedences.OptionalMemorial_12,
      isOptional: true,
    });
    expect((await romcal.getAllDefinitions())[heart].rank).toBe(Ranks.Memorial);
    expect((await romcal.getOneLiturgicalDay(heart, { year: 2026 }))?.rank).toBe(Ranks.Memorial);
    expect((await romcal.getOneLiturgicalDay(heart, { year: 2026, computeInWholeYear: true }))?.rank)
      .toBe(Ranks.OptionalMemorial);
    const next = await romcal.generateCalendar(2029);
    // St Ephrem is already optional, so the Immaculate Heart remains obligatory.
    expect(next['2029-06-09']).toMatchObject([{ id: heart, rank: Ranks.Memorial, isOptional: false }]);
  });

  test('resolving the same input twice leaves the original memorials intact', async () => {
    const romcal = new Romcal({ localizedCalendar: GeneralRoman_En });
    const mary = await romcal.getOneLiturgicalDay(heart, { year: 2026 });
    const anthony = await romcal.getOneLiturgicalDay('anthony_of_padua_priest', { year: 2026 });
    const weekday = await romcal.getOneLiturgicalDay('ordinary_time_10_saturday', { year: 2026 });
    if (!mary || !weekday || !anthony) throw new Error('Missing memorial or weekday');
    const input = { date: mary.date, days: [mary, anthony, weekday] };
    for (let i = 0; i < 2; i += 1) {
      const { onDate } = Unly1969Rubrics.resolveOccurrences(input);
      expect(onDate.map((d) => d.id)).toEqual([weekday.id, heart, anthony.id]);
      expect(onDate[1].rankName).toBe('optional memorial');
      expect({ ...onDate[1] }).toEqual({
        ...mary,
        rank: Ranks.OptionalMemorial,
        precedence: Precedences.OptionalMemorial_12,
        isOptional: true,
      });
    }
    for (const day of [mary, anthony]) {
      expect(day).toMatchObject({
        rank: Ranks.Memorial,
        precedence: Precedences.GeneralMemorial_10,
        isOptional: false,
      });
    }
  });

  test('keeps an existing optional memorial alongside the two that become optional', async () => {
    expect(await idsOn(Scotland_En, '2029-06-09')).toEqual([
      'ordinary_time_9_saturday',
      heart,
      'columba_of_iona_abbot',
      'ephrem_the_syrian_deacon',
      saturday,
    ]);
  });

  test('a prevailing memorial excludes both the competing memorial and an existing optional memorial', async () => {
    const local = withInputs(Scotland_En, {
      [heart]: [...Scotland_En.inputs[heart], { memorialCoincidence: 'prevails' }],
    });
    expect(await idsOn(local, '2029-06-09')).toEqual([heart]);
  });

  test('accepts frozen JSON input including a previously optional memorial', async () => {
    const romcal = new Romcal({ localizedCalendar: Scotland_En });
    const ids = [heart, 'columba_of_iona_abbot', 'ephrem_the_syrian_deacon', 'ordinary_time_9_saturday'];
    const days = await Promise.all(ids.map(async (id) => {
      const day = await romcal.getOneLiturgicalDay(id, { year: 2029 });
      if (!day) throw new Error(id);
      return JSON.parse(JSON.stringify(day.toJson()));
    }));
    days.forEach(Object.freeze);
    const { onDate } = Unly1969Rubrics.resolveOccurrences({ date: '2029-06-09', days });
    expect(onDate[0].rank).toBe(Ranks.Weekday);
    expect(onDate[1].rankName).toBe(Ranks.OptionalMemorial);
    expect(onDate[3]).toMatchObject({ id: ids[2], isOptional: true, rankName: days[2].rankName });
    expect(days[2].isOptional).toBe(false);
  });

  test.each([GeneralRoman_En, reverseDefinitions(GeneralRoman_En)])(
    'Mary, Mother of the Church, prevails over St Justin in either definition order (#%#)',
    async (bundle) => {
      expect(await idsOn(bundle, '2020-06-01')).toEqual(['mary_mother_of_the_church']);
    }
  );

  test.each(['2042-05-26', '2053-05-26'])('Mary, Mother of the Church, prevails over St Philip Neri on %s', async (date) => {
    expect(await idsOn(GeneralRoman_En, date)).toEqual(['mary_mother_of_the_church']);
  });

  test('a feast still takes precedence over Mary, Mother of the Church', async () => {
    const local = withInputs(GeneralRoman_En, {
      local_feast: [{ dateDef: { month: 6, date: 1 }, precedence: Precedences.ProperFeast_8f }],
    });
    expect(await idsOn(local, '2020-06-01')).toEqual(['local_feast']);
  });

  const bothPrevail = withInputs(France_En, {
    anthony_of_padua_priest: [...France_En.inputs.anthony_of_padua_priest, { memorialCoincidence: 'prevails' }],
    local_memorial: [{ dateDef: { month: 6, date: 13 }, precedence: Precedences.ProperMemorial_11b }],
  });

  test.each([bothPrevail, reverseDefinitions(bothPrevail)])(
    'keeps the equally preferred memorials alongside the Saturday option (#%#)',
    async (bundle) => {
      const calendar = await generate(bundle, 2026);
      expect(calendar['2026-06-13']).toMatchObject([
        { rank: Ranks.Weekday, isOptional: false },
        { id: 'anthony_of_padua_priest', rank: Ranks.OptionalMemorial, isOptional: true },
        { id: heart, rank: Ranks.OptionalMemorial, isOptional: true },
        { id: saturday, rank: Ranks.OptionalMemorial, isOptional: true },
      ]);
    }
  );

  test('the table breaks a tie between prevailing memorials even when the lower one allows peers', async () => {
    const local = withInputs(France_Toulouse_En, {
      aventin_of_larboust_martyr: [
        ...France_Toulouse_En.inputs.aventin_of_larboust_martyr,
        { memorialCoincidence: 'prevails' },
      ],
    });
    expect(await idsOn(local, '2026-06-13')).toEqual([heart]);
    expect(await idsOn(reverseDefinitions(local), '2026-06-13')).toEqual([heart]);
  });

  test.each([GeneralRoman_En, bothPrevail])('a standalone call needs a weekday for the options (#%#)', async (base) => {
    const romcal = new Romcal({ localizedCalendar: base });
    const mary = await romcal.getOneLiturgicalDay(heart, { year: 2026 });
    const anthony = await romcal.getOneLiturgicalDay('anthony_of_padua_priest', { year: 2026 });
    if (!mary || !anthony) throw new Error('Missing memorial');
    expect(() => Unly1969Rubrics.resolveOccurrences({ date: mary.date, days: [mary, anthony] }))
      .toThrow('requires the weekday');
  });

  test.each([GeneralRoman_En, bothPrevail])('a transferred solemnity takes precedence (#%#)', async (base) => {
    const solemnity = { dateDef: { month: 6, date: 14 }, precedence: Precedences.GeneralSolemnity_3 };
    const bundle = withInputs(base, {
      first: [solemnity],
      second: [solemnity],
      monday: [{ ...solemnity, dateDef: { month: 6, date: 15 } }],
    });
    expect(await idsOn(bundle, '2026-06-13')).toEqual(['second']);
  });

  test('keeps a local feast or solemnity in its own right', async () => {
    expect(await idsOn(Portugal_En, '2026-06-13')).toEqual(['anthony_of_padua_priest']);
    expect(await idsOn(France_Lyon_En, '2025-06-28')).toEqual(['irenaeus_of_lyon_bishop']);
  });
});
