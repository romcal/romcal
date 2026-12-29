import { CalendarOccurrenceInput, PatronTitle } from '@internal/generator';
import { Unly1969Rubrics } from '@internal/rite-roman1969/rubrics';
import { Roman1969Vocabulary } from '@internal/rite-roman1969/vocabulary';
import { LiturgicalDay, Period, Romcal } from '@src/rite-roman1969';

const { Precedences, Ranks } = Romcal;

const day = (
  partial: Pick<LiturgicalDay, 'id' | 'date' | 'precedence' | 'rank'> &
    Partial<
      Pick<LiturgicalDay, 'periods' | 'isOptional' | 'allowSimilarRankItems' | 'titles' | 'dateDef' | 'dateExceptions' | 'transfer'>
    >
): LiturgicalDay =>
  ({
    dateDef: {},
    dateExceptions: [],
    periods: [],
    isOptional: false,
    allowSimilarRankItems: false,
    ...partial,
  }) as LiturgicalDay;

describe('Unly1969Rubrics', () => {
  test('source cites Normae universales / UNLY n. 59', () => {
    const { source } = Unly1969Rubrics;
    expect(source).toMatchObject({
      abbreviation: 'UNLY',
      titleLatin: 'Normae universales de anno liturgico et de Calendario',
      primaryLocus: 'n. 59',
      year: 1969,
    });
  });

  test('resolveOccurrences downgrades a memorial to optional on a privileged weekday', () => {
    const privilegedWeekday = day({
      id: 'lent_1_monday',
      date: '2020-03-02',
      precedence: Precedences.PrivilegedWeekday_9,
      rank: Ranks.Weekday,
    });
    const memorial = day({
      id: 'some_memorial',
      date: '2020-03-02',
      precedence: Precedences.GeneralMemorial_10,
      rank: Ranks.Memorial,
    });

    // Engine precedence order: PrivilegedWeekday_9 sorts before GeneralMemorial_10.
    const { onDate, transfers } = Unly1969Rubrics.resolveOccurrences({
      date: '2020-03-02',
      days: [privilegedWeekday, memorial],
    });

    expect(onDate.map((d) => d.id)).toEqual(['lent_1_monday', 'some_memorial']);
    expect(onDate[1].isOptional).toBe(true);
    expect(transfers).toEqual([]);
  });

  test('a direct call does not turn a memorial into an optional in Holy Week', () => {
    const date = '2024-03-25';
    const weekday = day({
      id: 'monday',
      date,
      precedence: Precedences.PrivilegedWeekday_9,
      rank: Ranks.Weekday,
      periods: [Period.HolyWeek],
    });
    const memorial = day({ id: 'memorial', date, precedence: Precedences.GeneralMemorial_10, rank: Ranks.Memorial });

    expect(Unly1969Rubrics.resolveOccurrences({ date, days: [weekday, memorial] }).onDate).toEqual([weekday]);
    expect(memorial.isOptional).toBe(false);
  });

  test('resolveOccurrences keeps an optional day of higher precedence than the default liturgical day', () => {
    const sunday = day({
      id: 'ordinary_time_30_sunday',
      date: '2026-10-25',
      precedence: Precedences.UnprivilegedSunday_6,
      rank: Ranks.Sunday,
    });
    const optionalSolemnity = day({
      id: 'dedication_of_consecrated_churches',
      date: '2026-10-25',
      precedence: Precedences.ProperSolemnity_DedicationOfTheOwnChurch_4b,
      rank: Ranks.Solemnity,
      isOptional: true,
    });

    // Engine order: optional days sort after the others, whatever their precedence.
    const { onDate } = Unly1969Rubrics.resolveOccurrences({
      date: '2026-10-25',
      days: [sunday, optionalSolemnity],
    });

    expect(onDate.map((d) => d.id)).toEqual(['ordinary_time_30_sunday', 'dedication_of_consecrated_churches']);
  });

  test('resolveOccurrences keeps an optional day of lower precedence than the default liturgical day', () => {
    const sunday = day({
      id: 'ordinary_time_6_sunday',
      date: '2024-02-11',
      precedence: Precedences.UnprivilegedSunday_6,
      rank: Ranks.Sunday,
    });
    const optionalMemorial = day({
      id: 'sunday_after_lunar_new_years_day',
      date: '2024-02-11',
      precedence: Precedences.OptionalMemorial_12,
      rank: Ranks.OptionalMemorial,
      isOptional: true,
    });

    const { onDate } = Unly1969Rubrics.resolveOccurrences({
      date: '2024-02-11',
      days: [sunday, optionalMemorial],
    });

    expect(onDate.map((d) => d.id)).toEqual(['ordinary_time_6_sunday', 'sunday_after_lunar_new_years_day']);
  });

  test('resolveOccurrences returns no transfer when no solemnity is impeded', () => {
    const { transfers } = Unly1969Rubrics.resolveOccurrences({
      date: '2020-06-01',
      days: [
        day({
          id: 'weekday_of_ordinary_time',
          date: '2020-06-01',
          precedence: Precedences.Weekday_13,
          rank: Ranks.Weekday,
        }),
      ],
    });
    expect(transfers).toEqual([]);
  });

  test('resolveOccurrences keeps nothing on a date with no day', () => {
    expect(Unly1969Rubrics.resolveOccurrences({ date: '2020-06-01', days: [] })).toEqual({
      onDate: [],
      transfers: [],
    });
  });

  test('resolveOccurrences keeps the Thursday of the Lord’s Supper when it is the only day of the date', () => {
    const thursday = day({
      id: 'thursday_of_the_lords_supper',
      date: '2020-04-09',
      precedence: Precedences.Triduum_1,
      rank: Ranks.Solemnity,
    });

    expect(
      Unly1969Rubrics.resolveOccurrences({ date: '2020-04-09', days: [thursday] }).onDate
    ).toEqual([thursday]);
  });

  // Exercise the same entry point with the additional context supplied by Calendar.
  type Input = CalendarOccurrenceInput<Roman1969Vocabulary>;
  const resolve = ({ days, date, dayOn, exceptionOf = () => undefined }: Omit<Input, 'exceptionOf'> & {
    exceptionOf?: Input['exceptionOf'];
  }) => {
    const input: Input = { date, days, dayOn, exceptionOf };
    return Unly1969Rubrics.resolveOccurrences(input);
  };

  describe('UNLY #60: impeded solemnities', () => {
    const date = '2024-04-22';
    const weekday = day({ id: 'weekday', date, precedence: Precedences.Weekday_13, rank: Ranks.Weekday });
    const octaveDay = day({ id: 'octave', date, precedence: Precedences.WeekdayOfEasterOctave_2, rank: Ranks.Weekday });
    const solemnity = (id: string, precedence: string = Precedences.GeneralSolemnity_3): LiturgicalDay =>
      day({ id, date, precedence, rank: Ranks.Solemnity } as Parameters<typeof day>[0]);

    // The celebrations of the days around 22 April, by offset in days: 0 is the date resolved.
    const around =
      (held: Record<number, LiturgicalDay>, from = -5, to = 5) =>
        (other: string): LiturgicalDay | undefined => {
          const offset = Math.round((Date.parse(other) - Date.parse(date)) / 86400000);
          return offset < from || offset > to ? undefined : (held[offset] ?? weekday);
        };
    const free = around({});

    test('a direct call without calendar context resolves only the supplied date', () => {
      const impeded = solemnity('impeded');
      expect(Unly1969Rubrics.resolveOccurrences({ date, days: [octaveDay, impeded] })).toEqual({
        onDate: [octaveDay],
        transfers: [],
      });
    });

    test('a solemnity impeded by a day of nos. 1-8 is transferred to the closest day and omitted here', () => {
      const impeded = solemnity('impeded');
      const { onDate, transfers } = resolve({
        date,
        days: [octaveDay, impeded],
        dayOn: free,
      });

      expect(onDate).toEqual([octaveDay]);
      expect(transfers).toEqual([
        { date: '2024-04-23', day: impeded, candidateDates: ['2024-04-21', '2024-04-23'] },
      ]);
    });

    describe('a solemnity that a date exception moved onto the date', () => {
      const movedSolemnity = (extra: Record<string, unknown> = {}): LiturgicalDay =>
        day({
          ...solemnity('moved', Precedences.ProperSolemnity_PrincipalPatron_4a),
          dateDef: { month: 4, date: 21 },
          dateExceptions: [{ ifIsDayOfWeek: 0, setDate: { addDay: 1 } }],
          transfer: { from: '2024-04-21' },
          ...extra,
        });
      const exceptionOf = (item: LiturgicalDay) => item.dateExceptions[0];
      const feast = day({ id: 'feast', date, precedence: Precedences.GeneralFeast_7, rank: Ranks.Feast });
      const sundayOfEaster = day({
        id: 'easter_time_4_sunday',
        date: '2024-04-21',
        precedence: Precedences.PrivilegedSunday_2,
        rank: Ranks.Sunday,
      });

      test('a Sunday transfer skips the feast on Monday', () => {
        const moved = movedSolemnity();
        const { onDate, transfers } = resolve({
          exceptionOf,
          date,
          days: [moved, feast],
          dayOn: around({ [-1]: sundayOfEaster }),
        });

        expect(onDate).toEqual([feast]);
        expect(transfers).toEqual([{ date: '2024-04-23', day: moved }]);
      });

      test('a Sunday transfer still searches forward when Saturday is closer', () => {
        const moved = movedSolemnity();
        const { transfers } = resolve({
          exceptionOf,
          date,
          days: [moved, feast],
          dayOn: around({ [-1]: sundayOfEaster, 1: feast, 2: feast }),
        });

        expect(transfers).toEqual([{ date: '2024-04-25', day: moved }]);
      });

      test('is omitted when no day after the Monday is available', () => {
        const { onDate, transfers } = resolve({
          exceptionOf,
          date,
          days: [movedSolemnity(), feast],
          dayOn: around({ [-1]: sundayOfEaster }, -5, 0),
        });

        expect(onDate).toEqual([feast]);
        expect(transfers).toEqual([]);
      });

      const assigned = (extra: Record<string, unknown> = {}) => movedSolemnity({
        dateDef: { month: 4, date: 18 },
        transfer: { from: '2024-04-18' },
        dateExceptions: [{ ifIsDayOfWeek: 4, setDate: { month: 4, date: 22 } }],
        ...extra,
      });

      test('an assigned solemnity keeps its normal precedence over a feast', () => {
        const moved = assigned();
        const { onDate, transfers } = resolve({ exceptionOf, date, days: [moved, feast], dayOn: free });
        expect(onDate).toEqual([moved]);
        expect(transfers).toEqual([]);
      });

      test('an assigned solemnity takes precedence over a lower solemnity', () => {
        const lower = solemnity('lower', Precedences.ProperSolemnity_PrincipalPatron_4a);
        const moved = assigned({ precedence: Precedences.GeneralSolemnity_3 });
        const { onDate, transfers } = resolve({
          exceptionOf,
          date,
          days: [moved, lower, feast],
          dayOn: around({ [-1]: sundayOfEaster }),
        });
        expect(onDate).toEqual([moved]);
        expect(transfers).toEqual([{ date: '2024-04-23', day: lower }]);
      });

      test('an assigned solemnity impeded again can move back to the closest free day', () => {
        const fixed = solemnity('fixed');
        const moved = assigned();
        const { onDate, transfers } = resolve({
          exceptionOf,
          date,
          days: [fixed, moved, feast],
          dayOn: around({ [-1]: sundayOfEaster, 1: solemnity('other'), 2: feast }),
        });

        expect(onDate).toEqual([fixed]);
        expect(transfers).toEqual([{ date: '2024-04-20', day: moved }]);
      });

      test('an assigned feast blocks a proposed transfer but yields to an assigned solemnity', () => {
        const assignedFeast = assigned({ id: 'another', precedence: Precedences.GeneralFeast_7, rank: Ranks.Feast });
        const candidate = movedSolemnity();
        const dayOn = around({ [-1]: sundayOfEaster });
        const { onDate, transfers } = resolve({
          exceptionOf,
          date,
          days: [candidate, assignedFeast],
          dayOn,
        });
        expect(onDate).toEqual([assignedFeast]);
        expect(transfers).toEqual([{ date: '2024-04-23', day: candidate }]);

        const fixed = assigned();
        const resolved = resolve({ exceptionOf, date, days: [fixed, assignedFeast], dayOn });
        expect(resolved.onDate).toEqual([fixed]);
      });
    });

    test('the following day is preferred to the previous one at the same distance', () => {
      const impeded = solemnity('impeded');
      const { transfers } = resolve({ date, days: [octaveDay, impeded], dayOn: free });

      expect(transfers?.[0].date).toBe('2024-04-23');
    });

    test('an earlier day is chosen when it is closer', () => {
      const impeded = solemnity('impeded');
      const busy = octaveDay;
      const { transfers } = resolve({
        date,
        days: [octaveDay, impeded],
        dayOn: around({ 1: busy }),
      });

      expect(transfers).toEqual([{ date: '2024-04-21', day: impeded }]);
    });

    test('a day listed in nos. 1-8 is not available, whether it is a solemnity or a feast', () => {
      const impeded = solemnity('impeded');
      const feast = day({ id: 'feast', date, precedence: Precedences.GeneralFeast_7, rank: Ranks.Feast });
      const { transfers } = resolve({
        date,
        days: [octaveDay, impeded],
        dayOn: around({ 1: solemnity('other'), [-1]: feast, 2: weekday }),
      });

      expect(transfers).toEqual([
        { date: '2024-04-24', day: impeded, candidateDates: ['2024-04-20', '2024-04-24'] },
      ]);
    });

    test('several impeded solemnities are transferred to different days', () => {
      const first = solemnity('first');
      const second = solemnity('second');
      const { transfers } = resolve({
        date,
        days: [octaveDay, first, second],
        dayOn: free,
      });

      expect(transfers).toEqual([
        { date: '2024-04-23', day: first, candidateDates: ['2024-04-21', '2024-04-23'] },
        { date: '2024-04-21', day: second },
      ]);
    });

    test('a solemnity is omitted when no day of the year is available', () => {
      const impeded = solemnity('impeded');
      const { onDate, transfers } = resolve({
        date,
        days: [octaveDay, impeded],
        dayOn: around({ 1: octaveDay, [-1]: octaveDay }, -1, 1),
      });

      expect(onDate).toEqual([octaveDay]);
      expect(transfers).toEqual([]);
    });

    test('an optional solemnity is not transferred', () => {
      const optional = { ...solemnity('optional'), isOptional: true } as LiturgicalDay;
      const { transfers } = resolve({ date, days: [octaveDay, optional], dayOn: free });

      expect(transfers).toEqual([]);
    });

    test('a transferred solemnity wins on its new day, the other days being omitted', () => {
      const transferred = solemnity('transferred');
      const { onDate, transfers } = resolve({
        date,
        days: [transferred, weekday],
        dayOn: free,
      });

      expect(onDate.map((d) => d.id)).toEqual(['transferred']);
      expect(transfers).toEqual([]);
    });

    test('the transfer crosses the end of a month and of a year', () => {
      const impeded = solemnity('impeded');
      const { transfers } = resolve({
        date: '2020-12-31',
        days: [{ ...octaveDay, date: '2020-12-31' } as LiturgicalDay, impeded],
        dayOn: (other) => (other === '2021-01-01' ? weekday : undefined),
      });

      expect(transfers).toEqual([{ date: '2021-01-01', day: impeded }]);
    });
  });

  describe('the ruling on the coincidence of the Sacred Heart and the Nativity of St John the Baptist', () => {
    const date = '2022-06-24';
    const other = day({ id: 'other', date, precedence: Precedences.Weekday_13, rank: Ranks.Weekday });
    const sacredHeart = day({
      id: 'most_sacred_heart_of_jesus',
      date,
      precedence: Precedences.GeneralSolemnity_3,
      rank: Ranks.Solemnity,
    });
    const baptist = (extra: Partial<LiturgicalDay> = {}): LiturgicalDay =>
      day({
        id: 'nativity_of_john_the_baptist',
        date,
        precedence: Precedences.GeneralSolemnity_3,
        rank: Ranks.Solemnity,
        titles: [],
        ...extra,
      } as Parameters<typeof day>[0]);
    const dayOn = (): LiturgicalDay => other;

    test('the Sacred Heart is celebrated and the Nativity of St John the Baptist is anticipated to the day before', () => {
      const nativity = baptist();
      const { onDate, transfers } = resolve({
        date,
        days: [sacredHeart, nativity, other],
        dayOn,
      });

      expect(onDate).toEqual([sacredHeart]);
      expect(transfers).toEqual([{ date: '2022-06-23', day: nativity }]);
    });

    test.each([
      ['a patron title', { titles: [PatronTitle.PrincipalPatronOfTheDiocese] }],
      ['the precedence of a patron of the place', { precedence: Precedences.ProperSolemnity_PrincipalPatron_4a }],
      [
        'the precedence of a patron of a religious community',
        { precedence: Precedences.ProperSolemnity_TitleOrFounderOrPrimaryPatronOfAReligiousOrg_4d },
      ],
    ])('where St John the Baptist is a patron (%s), he is celebrated and the Sacred Heart is anticipated', (_n, extra) => {
      const nativity = baptist(extra as Partial<LiturgicalDay>);
      const { onDate, transfers } = resolve({
        date,
        days: [nativity, sacredHeart, other],
        dayOn,
      });

      expect(onDate).toEqual([nativity]);
      expect(transfers).toEqual([{ date: '2022-06-23', day: sacredHeart }]);
    });

    test('is not applied when only one of the two celebrations is on the date', () => {
      const { onDate, transfers } = resolve({ date, days: [baptist(), other], dayOn });

      expect(onDate.map((d) => d.id)).toEqual(['nativity_of_john_the_baptist']);
      expect(transfers).toEqual([]);
    });
  });

  test('resolveOccurrences does not keep twice a similar-rank day that is already kept as optional', () => {
    const weekday = day({
      id: 'weekday_a',
      date: '2020-06-02',
      precedence: Precedences.Weekday_13,
      rank: Ranks.Weekday,
      allowSimilarRankItems: true,
    });
    const optionalWeekday = day({
      id: 'weekday_b',
      date: '2020-06-02',
      precedence: Precedences.Weekday_13,
      rank: Ranks.Weekday,
      allowSimilarRankItems: true,
      isOptional: true,
    });

    const { onDate } = Unly1969Rubrics.resolveOccurrences({
      date: '2020-06-02',
      days: [weekday, optionalWeekday],
    });

    expect(onDate.map((d) => d.id)).toEqual(['weekday_a', 'weekday_b']);
  });

  test('is the rubrics object on the registered 1969 rite vocabulary', () => {
    // Compile-time lock: Unly1969Rubrics is Rubrics<Roman1969Vocabulary>.
    const _: Roman1969Vocabulary['precedence'] = Unly1969Rubrics.precedences[0];
    expect(_).toBeDefined();
  });
});
