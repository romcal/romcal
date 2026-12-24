import { LiturgicalDayConfig, buildOccurrence } from './liturgical-day-config';

class StubDates {
  static firstSundayOfAdvent = (year: number): Date => new Date(Date.UTC(year - 1, 11, 1));
}

describe('LiturgicalDayConfig', () => {
  afterEach(() => {
    jest.useRealTimers();
  });

  it('starts the next liturgical year at Advent and respects an explicit year', () => {
    const config = { dates: StubDates, scope: 'liturgical' } as never;
    jest.useFakeTimers().setSystemTime(new Date('2024-11-30T23:59:59Z'));
    expect(new LiturgicalDayConfig(config).year).toBe(2024);
    jest.setSystemTime(new Date('2024-12-01T00:00:00Z'));
    expect(new LiturgicalDayConfig(config).year).toBe(2025);
    expect(new LiturgicalDayConfig(config, 2024).year).toBe(2024);
  });
});

describe('buildOccurrence', () => {
  it('respects a custom buildDate and its default year offset', () => {
    class CustomDates extends LiturgicalDayConfig {
      buildDate(_def: never, yearOffset = 1): Date {
        return new Date(Date.UTC(this.year + yearOffset, 2, 15));
      }
    }

    const config = new CustomDates({ dates: StubDates } as never, 2027);
    expect(buildOccurrence(config, {} as never)).toStrictEqual({ date: new Date('2028-03-15T00:00:00Z') });
    expect(buildOccurrence(config, {} as never, -1)).toStrictEqual({ date: new Date('2026-03-15T00:00:00Z') });
  });

  it('honours a replacement of buildDate on the prototype', () => {
    const config = new LiturgicalDayConfig({ dates: StubDates } as never, 2027);
    const date = new Date('2027-03-16T00:00:00Z');
    const custom = jest.spyOn(LiturgicalDayConfig.prototype, 'buildDate').mockReturnValue(date);
    try {
      expect(buildOccurrence(config, {} as never)).toStrictEqual({ date });
    } finally {
      custom.mockRestore();
    }
  });

  it('keeps the original date in the year of the occurrence when an exception applies', () => {
    const config = new LiturgicalDayConfig({ dates: StubDates } as never, 2027);
    const exception = { ifIsDayOfWeek: 1, setDate: { month: 4, date: 1 } };
    const def = {
      dateDef: { month: 3, date: 15 },
      dateExceptions: [exception],
    } as never;

    expect(config.buildDate(def)).toEqual(new Date('2027-04-01T00:00:00Z'));
    expect(buildOccurrence(config, def)).toStrictEqual({
      date: new Date('2027-04-01T00:00:00Z'),
      transfer: { from: '2027-03-15' },
      appliedException: exception,
    });
    expect(buildOccurrence(config, def, -1)).toStrictEqual({ date: new Date('2026-03-15T00:00:00Z') });
  });
});
