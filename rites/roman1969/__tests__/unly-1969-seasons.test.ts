import { GeneralRoman_En } from '@dist/rite-roman1969/bundles/general-roman';
import { Period, Season } from '@internal/generator';
import { LiturgicalCalendar, Romcal } from '@internal/rite-roman1969';

describe('Seasons in the 1969 calendar', () => {
  let calendar: LiturgicalCalendar;

  beforeAll(async () => {
    calendar = await new Romcal({ localizedCalendar: GeneralRoman_En, epiphanyOnSunday: false }).generateCalendar(2021);
  });

  test('places the second Sunday after Christmas before Epiphany on 3 January 2021', () => {
    const [sunday] = calendar['2021-01-03'];

    expect(sunday.id).toBe('second_sunday_after_christmas');
    expect(sunday.periods).toContain(Period.DaysBeforeEpiphany);
    expect(sunday.periods).not.toContain(Period.DaysFromEpiphany);
  });

  test('serializes the season and colour names of a Sunday of Christmas Time', () => {
    const [sunday] = calendar['2021-01-03'];

    expect(sunday.seasonNames).toEqual(['Christmas Time']);
    expect(sunday.colorNames).toEqual(['white']);
    expect(sunday.toJson()).toMatchObject({ seasonNames: sunday.seasonNames, colorNames: sunday.colorNames });
  });

  test('a memorial inherits the weekday and its season after Pentecost', () => {
    const [memorial] = calendar['2021-06-01'];

    expect(memorial.id).toBe('justin_martyr');
    expect(memorial.weekday?.id).toBe('ordinary_time_9_tuesday');
    expect(memorial.seasons).toEqual([Season.OrdinaryTime]);
    expect(memorial.periods).toContain(Period.LateOrdinaryTime);
    expect(memorial.calendar).toEqual(memorial.weekday?.calendar);
    expect(memorial.calendar).toMatchObject({ dayOfSeason: 46, weekOfSeason: 9 });
  });

  test('the last Saturday before Advent belongs to week 34', () => {
    const [saturday] = calendar['2021-11-27'];

    expect(saturday.periods).toContain(Period.LateOrdinaryTime);
    expect(saturday.calendar.weekOfSeason).toBe(34);
  });
});
