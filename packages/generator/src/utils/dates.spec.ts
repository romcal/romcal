import { Dates, daysInMonth } from './dates';

test('daysInMonth returns the correct number of days in the month of a given date', () => {
  const date1 = new Date('2023-02-15T00:00:00Z'); // February 2023 (28 days)
  const date2 = new Date('2024-02-15T00:00:00Z'); // February 2024 (29 days)
  const date3 = new Date('2023-05-15T00:00:00Z'); // May 2023 (31 days)
  const date4 = new Date('2023-06-15T00:00:00Z'); // June 2023 (30 days)

  expect(daysInMonth(date1)).toBe(28);
  expect(daysInMonth(date2)).toBe(29);
  expect(daysInMonth(date3)).toBe(31);
  expect(daysInMonth(date4)).toBe(30);
});

describe('allDatesInOctaveOfChristmas', () => {
  const config = {
    ascensionOnSunday: false,
    corpusChristiOnSunday: false,
    easterCalculationType: 'gregorian',
    epiphanyOnSunday: true,
    scope: 'gregorian',
    temporalOverrides: undefined,
  };
  const iso = (date: Date): string => date.toISOString().slice(0, 10);

  const years = Array.from({ length: 31 }, (_, i) => 2010 + i);

  it.each(years)('runs from Christmas to Mary Mother of God in %i', (year) => {
    const octave = new Dates(config as never, year).allDatesInOctaveOfChristmas(year);

    expect(octave).toHaveLength(8);
    expect(iso(octave[0])).toBe(`${year}-12-25`);
    expect(iso(octave[6])).toBe(`${year}-12-31`);
    expect(iso(octave[7])).toBe(`${year + 1}-01-01`);
  });
});
