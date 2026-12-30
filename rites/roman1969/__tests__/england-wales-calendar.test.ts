import { England_EnGb } from '@dist/rite-roman1969/bundles/england';
import { Wales_EnGb } from '@dist/rite-roman1969/bundles/wales';
import { Romcal } from '@internal/rite-roman1969';

describe.each([
  ['England', England_EnGb],
  ['Wales', Wales_EnGb],
] as const)('%s holy days of obligation', (_country, localizedCalendar) => {
  test('retains solemnities without importing their weekday obligations', async () => {
    const calendar = await new Romcal({ localizedCalendar }).generateCalendar(2026);

    expect(calendar['2026-01-01'][0]).toMatchObject({
      id: 'mary_mother_of_god',
      isHolyDayOfObligation: false,
    });
    expect(calendar['2026-03-19'][0]).toMatchObject({
      id: 'joseph_spouse_of_mary',
      isHolyDayOfObligation: false,
    });
    expect(calendar['2026-12-08'][0]).toMatchObject({
      id: 'immaculate_conception_of_the_blessed_virgin_mary',
      isHolyDayOfObligation: false,
    });
  });

  test('keeps the obligations and transfers in the 2026 Liturgy Office calendar', async () => {
    const calendar = await new Romcal({ localizedCalendar }).generateCalendar(2026);
    const expected = {
      '2026-01-06': 'epiphany_of_the_lord',
      '2026-05-14': 'ascension_of_the_lord',
      '2026-06-07': 'most_holy_body_and_blood_of_christ',
      '2026-06-28': 'peter_and_paul_apostles',
      '2026-08-16': 'assumption_of_the_blessed_virgin_mary',
      '2026-11-01': 'all_saints',
      '2026-12-25': 'nativity_of_the_lord',
    };

    for (const [date, id] of Object.entries(expected)) {
      expect(calendar[date][0]).toMatchObject({ id, isHolyDayOfObligation: true });
    }

    const weekdayObligations = Object.entries(calendar)
      .filter(([date, [day]]) => new Date(date).getUTCDay() !== 0 && day.isHolyDayOfObligation)
      .map(([date]) => date);
    expect(weekdayObligations).toEqual(['2026-01-06', '2026-05-14', '2026-12-25']);
  });
});
