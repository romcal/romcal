import { France_Lyon_En } from '@dist/rite-roman1969/bundles/france.lyon';
import { GeneralRoman_En } from '@dist/rite-roman1969/bundles/general-roman';
import { Ireland_En } from '@dist/rite-roman1969/bundles/ireland';
import { Poland_En } from '@dist/rite-roman1969/bundles/poland';
import { Portugal_En } from '@dist/rite-roman1969/bundles/portugal';
import { Scotland_En } from '@dist/rite-roman1969/bundles/scotland';
import { UnitedStates_En } from '@dist/rite-roman1969/bundles/united-states';
import { Romcal, Unly1969Rubrics } from '@src/rite-roman1969';

import { idsOn, withInputs } from './helpers/calendar';

const { Precedences, Ranks } = Romcal;
const heart = 'immaculate_heart_of_mary';

describe('The Immaculate Heart of Mary (Prot. n. 2671/98/L)', () => {
  test.each([
    ['2025-06-28', GeneralRoman_En, 'ordinary_time_12_saturday', 'irenaeus_of_lyon_bishop'],
    ['2026-06-13', Poland_En, 'ordinary_time_10_saturday', 'anthony_of_padua_priest'],
    ['2027-06-05', UnitedStates_En, 'ordinary_time_9_saturday', 'boniface_of_mainz_bishop'],
    ['2020-06-20', Ireland_En, 'ordinary_time_11_saturday', 'irish_martyrs'],
  ] as const)('keeps the weekday and makes both memorials optional on %s', async (date, localizedCalendar, weekday, saint) => {
    const romcal = new Romcal({ localizedCalendar, scope: 'liturgical' });
    const calendar = await romcal.generateCalendar(Number(date.slice(0, 4)));
    const optional = {
      rank: Ranks.OptionalMemorial,
      precedence: Precedences.OptionalMemorial_12,
      rankName: 'optional memorial',
      isOptional: true,
    };
    expect(calendar[date][1].weekday).toBe(calendar[date][0]);
    expect(calendar[date]).toMatchObject([
      { id: weekday, rank: Ranks.Weekday, isOptional: false },
      { id: heart, ...optional },
      { id: saint, ...optional },
    ]);
  });

  test('only changes the rank for the year of the coincidence, including in JSON output', async () => {
    const romcal = new Romcal({ localizedCalendar: GeneralRoman_En, outputOptions: { calculateProperties: true } });
    const calendar = await romcal.generateCalendar(2026);
    expect(JSON.parse(JSON.stringify(calendar['2026-06-13'][1]))).toMatchObject({
      rank: Ranks.OptionalMemorial,
      rankName: 'optional memorial',
      precedence: Precedences.OptionalMemorial_12,
      isOptional: true,
    });
    expect((await romcal.getAllDefinitions())[heart].rank).toBe(Ranks.Memorial);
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
    ]);
  });

  test('accepts frozen JSON input including a previously optional memorial', async () => {
    const romcal = new Romcal({ localizedCalendar: Scotland_En });
    const ids = [heart, 'columba_of_iona_abbot', 'ephrem_the_syrian_deacon', 'ordinary_time_9_saturday'];
    const days = await Promise.all(ids.map(async (id) => {
      const day = await romcal.getOneLiturgicalDay(id, { year: 2029 });
      if (!day) throw new Error(id);
      return day.toJson();
    }));
    days.forEach(Object.freeze);
    const { onDate } = Unly1969Rubrics.resolveOccurrences({ date: '2029-06-09', days });
    expect(onDate[0].rank).toBe(Ranks.Weekday);
    expect(onDate[1].rankName).toBe(Ranks.OptionalMemorial);
    expect(onDate[3]).toMatchObject({ id: ids[2], isOptional: true, rankName: days[2].rankName });
    expect(days[2].isOptional).toBe(false);
  });

  test('does not make other pairs of obligatory memorials optional', async () => {
    // The Monday after Pentecost has its own rule, even when it coincides with St Justin.
    expect(await idsOn(GeneralRoman_En, '2020-06-01')).toEqual(['mary_mother_of_the_church']);
  });

  test('omits both memorials when a solemnity is subsequently transferred to the Saturday', async () => {
    const solemnity = { dateDef: { month: 6, date: 14 }, precedence: Precedences.GeneralSolemnity_3 };
    const bundle = withInputs(GeneralRoman_En, {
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
