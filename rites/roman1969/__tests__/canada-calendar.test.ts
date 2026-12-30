import { Canada_En, Canada_Es, Canada_Fr } from '@dist/rite-roman1969/bundles/canada';
import { Canada_Quebec_Fr } from '@dist/rite-roman1969/bundles/canada.quebec';
import { Romcal } from '@internal/rite-roman1969';

import { generate } from './helpers/calendar';

describe.each([
  ['Canada (English)', Canada_En],
  ['Canada (Spanish)', Canada_Es],
  ['Canada (French)', Canada_Fr],
  ['Quebec', Canada_Quebec_Fr],
] as const)('%s holy days of obligation', (_label, localizedCalendar) => {
  test('keeps the five solemnities without an obligation when they fall outside Sunday', async () => {
    const calendar = await generate(localizedCalendar, 2026);
    const expected = {
      '2026-03-19': 'joseph_spouse_of_mary',
      '2026-06-29': 'peter_and_paul_apostles',
      '2026-08-15': 'assumption_of_the_blessed_virgin_mary',
      '2026-12-08': 'immaculate_conception_of_the_blessed_virgin_mary',
    };

    for (const [date, id] of Object.entries(expected)) {
      expect(calendar[date][0]).toMatchObject({ id, rank: Romcal.Ranks.Solemnity, isHolyDayOfObligation: false });
    }
    expect(calendar['2026-03-19'][0].titles).toContain(Romcal.PatronTitles.PatronOfCanada);

    const nextYear = await generate(localizedCalendar, 2027);
    expect(nextYear['2027-11-01'][0]).toMatchObject({
      id: 'all_saints',
      rank: Romcal.Ranks.Solemnity,
      isHolyDayOfObligation: false,
    });
  });

  test('keeps the Sunday obligation for All Saints and the Assumption', async () => {
    const calendar = await generate(localizedCalendar, 2026);
    expect(calendar['2026-11-01'][0]).toMatchObject({ id: 'all_saints', isHolyDayOfObligation: true });

    const nextYear = await generate(localizedCalendar, 2027);
    expect(nextYear['2027-08-15'][0]).toMatchObject({
      id: 'assumption_of_the_blessed_virgin_mary',
      isHolyDayOfObligation: true,
    });
  });

  test('marks only 1 January and Christmas as days of obligation outside Sundays', async () => {
    const calendar = await generate(localizedCalendar, 2026);
    const weekdayObligations = Object.entries(calendar)
      .filter(([date, [day]]) => new Date(date).getUTCDay() !== 0 && day.isHolyDayOfObligation)
      .map(([date]) => date);
    expect(weekdayObligations).toEqual(['2026-01-01', '2026-12-25']);
  });
});
