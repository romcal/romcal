import { Mexico_Es } from '@dist/rite-roman1969/bundles/mexico';
import { Romcal } from '@internal/rite-roman1969';

// Complementary norm of the Mexican Episcopal Conference to canon 1246 § 2:
// https://cem.org.mx/wp-content/uploads/2022/04/Normas-CEM-a-luz-del-Nuevo-CDC-2.docx.pdf#page=17
describe('Mexico calendar', () => {
  test('transfers Epiphany and the Ascension to Sunday and keeps Corpus Christi on Thursday', async () => {
    const calendar = await new Romcal({ localizedCalendar: Mexico_Es }).generateCalendar(2026);

    expect(calendar['2026-01-04'][0]).toMatchObject({ id: 'epiphany_of_the_lord' });
    expect(calendar['2026-05-17'][0]).toMatchObject({ id: 'ascension_of_the_lord' });
    expect(calendar['2026-06-04'][0]).toMatchObject({
      id: 'most_holy_body_and_blood_of_christ',
      isHolyDayOfObligation: true,
    });
  });

  test('keeps the Mexican holy days of obligation', async () => {
    const calendar2026 = await new Romcal({ localizedCalendar: Mexico_Es }).generateCalendar(2026);
    const calendar2027 = await new Romcal({ localizedCalendar: Mexico_Es }).generateCalendar(2027);

    expect(calendar2027['2027-01-01'][0]).toMatchObject({ id: 'mary_mother_of_god', isHolyDayOfObligation: true });
    expect(calendar2026['2026-12-12'][0]).toMatchObject({ id: 'our_lady_of_guadalupe', isHolyDayOfObligation: true });
    expect(calendar2027['2027-12-25'][0]).toMatchObject({ id: 'nativity_of_the_lord', isHolyDayOfObligation: true });
  });

  test('removes the obligation from the days the norm lists', async () => {
    const calendar2026 = await new Romcal({ localizedCalendar: Mexico_Es }).generateCalendar(2026);
    const calendar2027 = await new Romcal({ localizedCalendar: Mexico_Es }).generateCalendar(2027);

    expect(calendar2027['2027-03-19'][0]).toMatchObject({ id: 'joseph_spouse_of_mary', isHolyDayOfObligation: false });
    expect(calendar2027['2027-06-29'][0]).toMatchObject({ id: 'peter_and_paul_apostles', isHolyDayOfObligation: false });
    expect(calendar2026['2026-08-15'][0]).toMatchObject({
      id: 'assumption_of_the_blessed_virgin_mary',
      isHolyDayOfObligation: false,
    });
    expect(calendar2027['2027-11-01'][0]).toMatchObject({ id: 'all_saints', isHolyDayOfObligation: false });
    expect(calendar2027['2027-12-08'][0]).toMatchObject({
      id: 'immaculate_conception_of_the_blessed_virgin_mary',
      isHolyDayOfObligation: false,
    });
  });
});
