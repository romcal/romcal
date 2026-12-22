import { LiturgicalDayConfig } from './liturgical-day-config';

describe('LiturgicalDayConfig.buildDateWithOrigin', () => {
  it('keeps the original date in the year of the occurrence when an exception applies', () => {
    class StubDates {
      static firstSundayOfAdvent = (year: number): Date => new Date(Date.UTC(year - 1, 11, 1));
    }

    const config = new LiturgicalDayConfig({ dates: StubDates } as never, 2027);
    const def = {
      dateDef: { month: 3, date: 15 },
      dateExceptions: [{ ifIsDayOfWeek: 1, setDate: { month: 4, date: 1 } }],
    } as never;

    expect(config.buildDateWithOrigin(def)).toStrictEqual({
      date: new Date('2027-04-01T00:00:00Z'),
      transfer: { from: '2027-03-15' },
    });
    expect(config.buildDateWithOrigin(def, -1)).toStrictEqual({ date: new Date('2026-03-15T00:00:00Z') });
  });
});
