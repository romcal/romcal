import { Spain_Es } from '@dist/rite-roman1969/bundles/spain';
import { Romcal } from '@internal/rite-roman1969';

// Archdiocese of Seville, holy days of obligation and movable feasts in 2025:
// https://www.archisevilla.org/fiestas-de-precepto-y-movibles-en-2025/
describe('Spain calendar', () => {
  test('keeps Epiphany on 6 January and transfers the Ascension and Corpus Christi to Sunday', async () => {
    const calendar = await new Romcal({ localizedCalendar: Spain_Es }).generateCalendar(2025);

    expect(calendar['2025-01-06'][0]).toMatchObject({ id: 'epiphany_of_the_lord', isHolyDayOfObligation: true });
    expect(calendar['2025-06-01'][0]).toMatchObject({ id: 'ascension_of_the_lord' });
    expect(calendar['2025-06-22'][0]).toMatchObject({ id: 'most_holy_body_and_blood_of_christ' });
  });

  test('keeps the holy days of obligation common to all of Spain', async () => {
    const calendar = await new Romcal({ localizedCalendar: Spain_Es }).generateCalendar(2025);
    const expected = {
      '2025-01-01': 'mary_mother_of_god',
      '2025-03-19': 'joseph_spouse_of_mary',
      '2025-07-25': 'james_apostle',
      '2025-08-15': 'assumption_of_the_blessed_virgin_mary',
      '2025-11-01': 'all_saints',
      '2025-12-08': 'immaculate_conception_of_the_blessed_virgin_mary',
      '2025-12-25': 'nativity_of_the_lord',
    };

    for (const [date, id] of Object.entries(expected)) {
      expect(calendar[date][0]).toMatchObject({ id, isHolyDayOfObligation: true });
    }
  });

  test('has no obligation on Sts Peter and Paul', async () => {
    const calendar = await new Romcal({ localizedCalendar: Spain_Es }).generateCalendar(2026);

    expect(calendar['2026-06-29'][0]).toMatchObject({ id: 'peter_and_paul_apostles', isHolyDayOfObligation: false });
  });
});
